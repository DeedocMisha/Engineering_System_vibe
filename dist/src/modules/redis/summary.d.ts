export declare class SummaryMemory {
    private static readonly TTL_DAYS;
    static set(sessionId: string, summary: string, ttlDays?: number): Promise<void>;
    static get(sessionId: string): Promise<string | null>;
    static update(sessionId: string, newSummary: string): Promise<void>;
}
