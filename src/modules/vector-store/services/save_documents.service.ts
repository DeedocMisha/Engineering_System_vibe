import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { RAGChunk } from '../../database/types/rag-chunk.interface';
import * as crypto from 'crypto';
import 'dotenv/config';

@Injectable()
export class VectorStoreService implements OnModuleDestroy {
  private qdrant: QdrantClient;
  private prisma: PrismaClient;

  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });

    this.qdrant = new QdrantClient({
      url: process.env.QDRANT_URL || 'http://localhost:6333',
    });
  }

  async saveChunks(
    pgChunks: any[],
    originalChunks: RAGChunk[],
    documentId: string,
  ): Promise<string[]> {
    console.log(`🔍 Saving ${pgChunks.length} chunks to Qdrant...`);

    await this.ensureCollection();

    const savedIds: string[] = [];
    const embeddingModel = process.env.EMBEDDING_MODEL || 'nomic-embed-text';

    // Сначала создаем или находим документ в таблице Document
    let dbDocumentId: string;

    // Генерируем UUID из fileName если это не UUID
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(documentId);

    if (isUUID) {
      dbDocumentId = documentId;
    } else {
      // Создаем детерминированный UUID из fileName
      const hash = crypto.createHash('sha256').update(documentId).digest('hex');
      dbDocumentId = `${hash.substring(0, 8)}-${hash.substring(8, 12)}-${hash.substring(12, 16)}-${hash.substring(16, 20)}-${hash.substring(20, 32)}`;
    }

    // Проверяем/создаем документ
    const document = await this.prisma.document.upsert({
      where: { id: dbDocumentId },
      update: {},
      create: {
        id: dbDocumentId,
        source: documentId,
        title: documentId,
        content_hash: crypto.createHash('sha256').update(documentId).digest('hex'),
      },
    });
    console.log(`✅ Document ready: ${document.id}`);

    for (let i = 0; i < pgChunks.length; i++) {
      const pgChunk = pgChunks[i];
      const originalChunk = originalChunks[i];

      try {
        console.log(`🔄 Processing chunk ${pgChunk.id}...`);

        // Генерируем эмбеддинг
        const embedding = await this.generateEmbedding(originalChunk.content);
        console.log(`✅ Generated embedding for chunk ${pgChunk.id}`);

        // 1. Сохраняем в Qdrant
        await this.qdrant.upsert('documents', {
          points: [
            {
              id: pgChunk.id,
              vector: embedding,
              payload: {
                document_id: document.id,
                chunk_index: pgChunk.chunk_index,
                source: originalChunk.source,
                fileName: originalChunk.fileName,
                chunkHash: originalChunk.chunkHash,
                tags: this.extractTags(originalChunk.content),
                created_at: new Date().toISOString(),
              },
            },
          ],
        });
        console.log(`✅ Saved to Qdrant for chunk ${pgChunk.id}`);

        // 2. Сохраняем в PostgreSQL
        await this.prisma.$transaction(async (tx) => {
          // Создаем или обновляем чанк
          const chunk = await tx.documentChunk.upsert({
            where: { id: pgChunk.id },
            update: {
              content: originalChunk.content,
              chunk_index: pgChunk.chunk_index,
              document_id: document.id,
              token_count: originalChunk.content.length,
            },
            create: {
              id: pgChunk.id,
              document_id: document.id,
              chunk_index: pgChunk.chunk_index,
              content: originalChunk.content,
              token_count: originalChunk.content.length,
              created_at: new Date(),
            },
          });
          console.log(`✅ Saved chunk to PostgreSQL: ${chunk.id}`);

          // Создаем метаданные эмбеддинга
          const metadata = await tx.embeddingMetadata.upsert({
            where: { chunk_id: pgChunk.id },
            update: {
              model: embeddingModel,
              vector_db_id: `documents_${pgChunk.id}`,
            },
            create: {
              chunk_id: pgChunk.id,
              vector_db_id: `documents_${pgChunk.id}`,
              model: embeddingModel,
              created_at: new Date(),
            },
          });
          console.log(`✅ Saved metadata to DB for chunk ${pgChunk.id}:`, metadata.id);
        });

        savedIds.push(pgChunk.id);

        if ((i + 1) % 100 === 0) {
          console.log(`  ✓ Progress: ${i + 1}/${pgChunks.length} chunks`);
        }
      } catch (error) {
        console.error(`  ✗ Failed to save chunk ${pgChunk.id}:`, error.message);
      }
    }

    console.log(
      `✅ Saved ${savedIds.length}/${pgChunks.length} chunks to Qdrant`,
    );
    return savedIds;
  }

  async searchSimilar(
    query: string,
    limit: number = 10,
  ): Promise<any[]> {
    const queryEmbedding = await this.generateEmbedding(query);

    const searchResult = await this.qdrant.search('documents', {
      vector: queryEmbedding,
      limit: limit,
      with_payload: true,
    });

    const chunkIds = searchResult.map(point => point.id as string);

    const metadata = await this.prisma.embeddingMetadata.findMany({
      where: {
        chunk_id: { in: chunkIds }
      },
      include: {
        chunk: {
          include: {
            document: true
          }
        }
      }
    });

    return searchResult.map(point => ({
      ...point,
      metadata: metadata.find(m => m.chunk_id === point.id),
    }));
  }

  async deleteDocumentEmbeddings(documentId: string): Promise<void> {
    const chunks = await this.prisma.documentChunk.findMany({
      where: { document_id: documentId },
      select: { id: true }
    });

    const chunkIds = chunks.map(c => c.id);

    if (chunkIds.length === 0) return;

    await this.qdrant.delete('documents', {
      points: chunkIds,
    });

    await this.prisma.embeddingMetadata.deleteMany({
      where: {
        chunk_id: { in: chunkIds }
      }
    });

    console.log(`✅ Deleted embeddings for document ${documentId}`);
  }

  async getDocumentEmbeddingInfo(documentId: string): Promise<any> {
    const result = await this.prisma.documentChunk.findMany({
      where: { document_id: documentId },
      select: {
        id: true,
        content: true,
        chunk_index: true,
        embedding_metadata: {
          select: {
            model: true,
            created_at: true,
            vector_db_id: true
          }
        }
      }
    });

    return {
      document_id: documentId,
      total_chunks: result.length,
      chunks_with_embeddings: result.filter(c => c.embedding_metadata).length,
      embedding_model: result[0]?.embedding_metadata?.model || null,
      chunks: result
    };
  }

  private async ensureCollection() {
    try {
      const collections = await this.qdrant.getCollections();
      const exists = collections.collections.some(
        (c) => c.name === 'documents',
      );

      if (!exists) {
        await this.qdrant.createCollection('documents', {
          vectors: {
            size: 384,
            distance: 'Cosine',
          },
        });
        console.log('✅ Created Qdrant collection: documents');
      }
    } catch (error) {
      console.error('Failed to ensure collection:', error);
      throw error;
    }
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    try {
      const response = await fetch('http://localhost:11434/api/embeddings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: process.env.EMBEDDING_MODEL || 'nomic-embed-text',
          prompt: text
        })
      });

      const data = await response.json();
      return data.embedding;
    } catch (error) {
      console.warn('⚠️ Using mock embedding - Ollama not available');
      return new Array(384).fill(0).map(() => Math.random() - 0.5);
    }
  }

  private extractTags(content: string): string[] {
    const tags: string[] = [];
    const words = content.toLowerCase().split(/\s+/);

    const tagRules = {
      programming: ['nestjs', 'nodejs', 'typescript', 'javascript', 'python'],
      database: ['database', 'postgresql', 'redis', 'mongodb', 'sql'],
      api: ['api', 'rest', 'graphql', 'http', 'endpoint'],
      devops: ['docker', 'kubernetes', 'deployment', 'ci/cd'],
      frontend: ['react', 'vue', 'angular', 'html', 'css'],
    };

    for (const [tag, keywords] of Object.entries(tagRules)) {
      if (words.some(w => keywords.includes(w))) {
        tags.push(tag);
      }
    }

    return tags;
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
    console.log('VectorStoreService shutting down...');
  }
}
