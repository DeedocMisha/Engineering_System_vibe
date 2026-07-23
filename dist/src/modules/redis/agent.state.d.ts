export interface AgentState {
    step: 'init' | 'search' | 'process' | 'respond' | 'error';
    iteration: number;
    collectedDocs: string[];
    context?: Record<string, any>;
    startTime: number;
    lastUpdate: number;
}
export declare class AgentStateManager {
    private static readonly TTL_MINUTES;
    static set(runId: string, state: Partial<AgentState>, ttlMinutes?: number): Promise<void>;
    static get(runId: string): Promise<AgentState | null>;
    static delete(runId: string): Promise<void>;
}
