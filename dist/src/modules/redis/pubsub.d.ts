export interface AgentEvent {
    type: 'task_started' | 'task_completed' | 'task_failed' | 'message';
    agentId: string;
    taskId?: string;
    data?: any;
    timestamp: number;
}
export declare class AgentEventBus {
    private static readonly CHANNELS;
    static publishEvent(event: AgentEvent): Promise<void>;
    static publishTask(task: any): Promise<void>;
    static subscribeToEvents(callback: (event: AgentEvent) => void): Promise<void>;
}
