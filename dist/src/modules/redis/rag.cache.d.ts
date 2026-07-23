export declare class RAGCache {
    private static readonly TTL_MINUTES;
    static set(query: string, chunks: string[], ttlMinutes?: number): Promise<string>;
    static get(query: string): Promise<string[] | null>;
    static invalidate(query: string): Promise<void>;
}
