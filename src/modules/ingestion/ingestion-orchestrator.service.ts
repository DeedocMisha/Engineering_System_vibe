import { Injectable } from '@nestjs/common';
import { DocumentStorageService } from '../database/save_documents.service';
import { RAGChunk } from '../database/types/rag-chunk.interface';
import { VectorStoreService } from '../vector-store/services/save_documents.service';

@Injectable()
export class IngestionOrchestratorService {
  constructor(
    private readonly pgStorage: DocumentStorageService,
    private readonly vectorStore: VectorStoreService,
  ) {}

  async processChunks(chunks: RAGChunk[]) {
    console.log(`🎯 Starting ingestion of ${chunks.length} chunks...`);

    // 1. Сохраняем чанки в PostgreSQL
    await this.pgStorage.saveChunks(chunks);
    console.log(`✅ Saved ${chunks.length} chunks to PostgreSQL`);

    // 2. Группируем чанки по fileName
    const chunksByDocument = new Map<string, RAGChunk[]>();

    for (const chunk of chunks) {
      const docId = chunk.fileName;
      if (!chunksByDocument.has(docId)) {
        chunksByDocument.set(docId, []);
      }
      chunksByDocument.get(docId)!.push(chunk);
    }

    console.log(`📊 Processing ${chunksByDocument.size} documents...`);

    // 3. Для каждого документа сохраняем эмбеддинги
    for (const [documentId, originalChunks] of chunksByDocument) {
      // Создаем pgChunks из оригинальных данных
      const pgChunks = originalChunks.map(chunk => ({
        id: chunk.id,
        chunk_index: chunk.metadata.chunkIndex,
        content: chunk.content,
        document_id: documentId,
      }));

      console.log(
        `💾 Saving embeddings for document ${documentId} (${pgChunks.length} chunks)`,
      );

      await this.vectorStore.saveChunks(
        pgChunks,
        originalChunks,
        documentId,
      );
    }

    console.log(`✅ Ingestion completed! Total chunks: ${chunks.length}`);
    return {
      success: true,
      totalChunks: chunks.length,
      documentsProcessed: chunksByDocument.size,
    };
  }
}
