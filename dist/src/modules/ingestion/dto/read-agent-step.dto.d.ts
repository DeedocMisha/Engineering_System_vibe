export declare class AgentStepDto {
    id: string;
    run_id: string;
    step_type: string;
    input: Record<string, unknown> | null;
    output: Record<string, unknown> | null;
    latency_ms: number;
    created_at: string;
}
