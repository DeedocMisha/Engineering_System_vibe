export declare class ToolCache {
    private static readonly DEFAULT_TTL;
    static set(toolName: string, params: Record<string, any>, result: any, ttlSeconds?: number): Promise<string>;
    static get(toolName: string, params: Record<string, any>): Promise<any | null>;
}
