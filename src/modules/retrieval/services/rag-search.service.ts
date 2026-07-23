// /home/deedoc/Projects/AI/Engineering_System_vibe/src/modules/retrieval/services/rag-search.service.ts

import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { RAGCache } from '../../redis/rag.cache';

export interface SearchResult {
  id: string;
  content: string;
  score: number;
  documentTitle: string;
  source: string;
  chunkIndex: number;
}

@Injectable()
export class RAGSearchService implements OnModuleDestroy {
  private qdrant: QdrantClient;
  private prisma: PrismaClient;
  private ollamaUrl: string;

  constructor() {
    // ✅ ПРАВИЛЬНАЯ ИНИЦИАЛИЗАЦИЯ PRISMA
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });

    this.qdrant = new QdrantClient({
      url: process.env.QDRANT_URL || 'http://localhost:6333',
    });

    this.ollamaUrl = process.env.OLLAMA_URL || 'http://ollama:11434';
    console.log(`🔧 Ollama URL: ${this.ollamaUrl}`);
  }

  async search(query: string, options?: {
    limit?: number;
    scoreThreshold?: number;
    skipCache?: boolean;
  }): Promise<SearchResult[]> {
    const { limit = 5, scoreThreshold = 0.5, skipCache = false } = options || {};

    // ШАГ 1: ПРОВЕРЯЕМ REDIS КЭШ
    if (!skipCache) {
      const cachedChunks = await RAGCache.get(query);
      if (cachedChunks && cachedChunks.length > 0) {
        console.log(`✅ [CACHE HIT] Найдено в Redis: "${query.substring(0, 50)}..."`);

        const chunks = await this.prisma.documentChunk.findMany({
          where: { id: { in: cachedChunks } },
          include: {
            document: { select: { title: true, source: true } }
          }
        });

        return chunks.map(chunk => ({
          id: chunk.id,
          content: chunk.content,
          score: 1.0,
          documentTitle: chunk.document.title,
          source: chunk.document.source,
          chunkIndex: chunk.chunk_index,
        }));
      }

      console.log(`❌ [CACHE MISS] Нет в Redis: "${query.substring(0, 50)}..."`);
    }

    // ШАГ 2: ГЕНЕРИРУЕМ ЭМБЕДДИНГ ЧЕРЕЗ OLLAMA
    console.log(`🧠 Генерация эмбеддинга через Ollama для: "${query.substring(0, 50)}..."`);
    const queryEmbedding = await this.generateEmbedding(query);

    if (!queryEmbedding || queryEmbedding.length === 0) {
      console.error(`❌ Не удалось сгенерировать эмбеддинг`);
      return [];
    }

    console.log(`✅ Эмбеддинг создан, размерность: ${queryEmbedding.length}`);

    // ШАГ 3: ИЩЕМ В QDRANT
    console.log(`🔍 [QDRANT] Поиск...`);

    const vectorResults = await this.qdrant.search('documents', {
      vector: queryEmbedding,
      limit: limit,
      with_payload: true,
      score_threshold: scoreThreshold,
    });

    console.log(`📊 Найдено ${vectorResults.length} результатов в Qdrant (порог: ${scoreThreshold})`);

    if (vectorResults.length === 0) {
      if (scoreThreshold > 0.3) {
        console.log(`🔄 Пробуем с порогом 0.3...`);
        const fallbackResults = await this.qdrant.search('documents', {
          vector: queryEmbedding,
          limit: limit,
          with_payload: true,
          score_threshold: 0.3,
        });

        if (fallbackResults.length > 0) {
          console.log(`📊 Найдено ${fallbackResults.length} результатов с порогом 0.3`);
          vectorResults.push(...fallbackResults);
        }
      }

      if (vectorResults.length === 0) {
        console.log(`⚠️ Ничего не найдено в Qdrant`);
        return [];
      }
    }

    // ШАГ 4: ПОЛУЧАЕМ ТЕКСТ ИЗ POSTGRESQL
    const chunkIds = vectorResults.map(r => r.id as string);

    const chunks = await this.prisma.documentChunk.findMany({
      where: { id: { in: chunkIds } },
      include: {
        document: { select: { title: true, source: true } }
      }
    });

    const results: SearchResult[] = chunks.map(chunk => {
      const vectorResult = vectorResults.find(v => v.id === chunk.id);
      return {
        id: chunk.id,
        content: chunk.content,
        score: vectorResult?.score || 0,
        documentTitle: chunk.document.title,
        source: chunk.document.source,
        chunkIndex: chunk.chunk_index,
      };
    });

    results.sort((a, b) => b.score - a.score);

    if (results.length > 0) {
      const chunkIdsForCache = results.map(r => r.id);
      await RAGCache.set(query, chunkIdsForCache);
    }

    return results;
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    const embeddingModel = process.env.EMBEDDING_MODEL || 'all-minilm';
    try {
      const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: embeddingModel,
          prompt: text.substring(0, 64),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ollama API error (${response.status}): ${errorText}`);
      }

      const data = await response.json();

      if (!data.embedding || !Array.isArray(data.embedding)) {
        throw new Error('Invalid embedding response from Ollama');
      }

      console.log(`✅ Эмбеддинг создан через модель: ${embeddingModel}`);
      return data.embedding;
    } catch (error) {
      console.error(`❌ Ollama embedding error:`, error.message);
      console.error(`   Проверьте: docker exec -it ollama ollama list`);
      console.error(`   Установите модель: docker exec -it ollama ollama pull ${embeddingModel}`);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
