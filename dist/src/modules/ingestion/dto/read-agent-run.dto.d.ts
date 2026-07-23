export declare class AgentRunDto {
    id: string;
    user_id: string;
    status: string;
    plan: Record<string, unknown> | null;
    result: Record<string, unknown> | null;
    created_at: string;
}
