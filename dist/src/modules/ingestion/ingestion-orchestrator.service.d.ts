import { DocumentStorageService } from '../database/save_documents.service';
import { RAGChunk } from '../database/types/rag-chunk.interface';
import { VectorStoreService } from '../vector-store/services/save_documents.service';
export declare class IngestionOrchestratorService {
    private readonly pgStorage;
    private readonly vectorStore;
    constructor(pgStorage: DocumentStorageService, vectorStore: VectorStoreService);
    processChunks(chunks: RAGChunk[]): Promise<{
        success: boolean;
        totalChunks: number;
        documentsProcessed: number;
    }>;
}
