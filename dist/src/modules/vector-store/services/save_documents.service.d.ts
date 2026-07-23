import { OnModuleDestroy } from '@nestjs/common';
import { RAGChunk } from '../../database/types/rag-chunk.interface';
import 'dotenv/config';
export declare class VectorStoreService implements OnModuleDestroy {
    private qdrant;
    private prisma;
    constructor();
    saveChunks(pgChunks: any[], originalChunks: RAGChunk[], documentId: string): Promise<string[]>;
    searchSimilar(query: string, limit?: number): Promise<any[]>;
    deleteDocumentEmbeddings(documentId: string): Promise<void>;
    getDocumentEmbeddingInfo(documentId: string): Promise<any>;
    private ensureCollection;
    private generateEmbedding;
    private extractTags;
    onModuleDestroy(): Promise<void>;
}
