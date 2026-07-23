export declare class CreateAgentStepDto {
    run_id: string;
    step_type: string;
    input: Record<string, unknown> | null;
    output: Record<string, unknown> | null;
    latency_ms: number;
    created_at: string;
}
