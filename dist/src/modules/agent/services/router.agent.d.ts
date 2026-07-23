export type RouterAgentMode = 'text' | 'file';
export type RouterAgentResult = {
    type: 'text';
    content: string;
} | {
    type: 'file';
    path: string;
};
export declare class RouterAgent {
    private readonly logger;
    private readonly uploadPath;
    private readonly maxResultsPerCycle;
    private readonly cycleDelayMs;
    private readonly pageDelayMs;
    private readonly fetchTimeoutMs;
    private readonly pageLoadTimeoutMs;
    private visitedUrls;
    execute(params: {
        query: string;
        durationMs: number;
        mode?: RouterAgentMode;
    }): Promise<RouterAgentResult>;
    private deepSearchForDuration;
    private searchDuckDuckGoLite;
    private fetchPageContent;
    private extractRealUrl;
    private buildDetailedReport;
    private normalizeSnippet;
    private sleep;
}
