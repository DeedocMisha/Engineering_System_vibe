export declare class EmbeddingCache {
    private static readonly TTL_HOURS;
    static set(model: string, text: string, vector: number[], ttlHours?: number): Promise<string>;
    static get(model: string, text: string): Promise<number[] | null>;
    static exists(model: string, text: string): Promise<boolean>;
}
