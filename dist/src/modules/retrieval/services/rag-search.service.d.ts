import { OnModuleDestroy } from '@nestjs/common';
export interface SearchResult {
    id: string;
    content: string;
    score: number;
    documentTitle: string;
    source: string;
    chunkIndex: number;
}
export declare class RAGSearchService implements OnModuleDestroy {
    private qdrant;
    private prisma;
    private ollamaUrl;
    constructor();
    search(query: string, options?: {
        limit?: number;
        scoreThreshold?: number;
        skipCache?: boolean;
    }): Promise<SearchResult[]>;
    private generateEmbedding;
    onModuleDestroy(): Promise<void>;
}
