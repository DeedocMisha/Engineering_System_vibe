import { RAGSearchService } from './services/rag-search.service';
export declare class RetrievalController {
    private readonly ragSearch;
    private prisma;
    constructor(ragSearch: RAGSearchService);
    search(body: {
        query: string;
        limit?: number;
    }): Promise<{
        error: string;
        success?: undefined;
        query?: undefined;
        results?: undefined;
        total?: undefined;
    } | {
        success: boolean;
        query: string;
        results: {
            id: string;
            content: string;
            fullContent: string;
            score: number;
            source: string;
            documentId: string;
            chunkIndex: number;
        }[];
        total: number;
        error?: undefined;
    }>;
    searchGet(query: string, limit?: string): Promise<{
        error: string;
        success?: undefined;
        query?: undefined;
        results?: undefined;
        total?: undefined;
    } | {
        success: boolean;
        query: string;
        results: {
            id: string;
            content: string;
            score: number;
            source: string;
            documentId: string;
        }[];
        total: number;
        error?: undefined;
    }>;
    getFullDocument(chunkId: string): Promise<{
        error: string;
        documentId?: undefined;
        title?: undefined;
        source?: undefined;
        content?: undefined;
    } | {
        documentId: string;
        title: string;
        source: string;
        content: string;
        error?: undefined;
    }>;
    clearCache(): Promise<{
        success: boolean;
        message: string;
    }>;
}
