export declare class WebMonitorAgent {
    private readonly logger;
    private readonly pollDelayMs;
    private readonly apiUrl;
    runMonitoring(query: string, durationMs: number): Promise<string>;
    private sleep;
}
