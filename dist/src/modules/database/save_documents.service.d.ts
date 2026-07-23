import { OnModuleDestroy } from '@nestjs/common';
import "dotenv/config";
import { RAGChunk } from './types/rag-chunk.interface';
export interface SavedDocumentResult {
    document: {
        id: string;
        source: string;
        title: string;
        content_hash: string;
        created_at: Date;
        updated_at: Date;
    };
    chunks: Array<{
        id: string;
        document_id: string;
        chunk_index: number;
        content: string;
        token_count: number;
        embedding_id: string | null;
        metadata: any;
    }>;
    originalChunks: RAGChunk[];
}
export declare class DocumentStorageService implements OnModuleDestroy {
    private prisma;
    private qdrant;
    private readonly ollamaUrl;
    private readonly embeddingModel;
    constructor();
    saveChunks(chunks: RAGChunk[]): Promise<SavedDocumentResult[]>;
    private saveDocumentWithChunks;
    private saveToVectorDB;
    private ensureCollection;
    private generateEmbedding;
    private extractTags;
    private countTokens;
    onModuleDestroy(): Promise<void>;
}
