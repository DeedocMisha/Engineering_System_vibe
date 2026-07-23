export interface RunRequest {
    query: string;
    durationMs?: number;
    mode?: 'text' | 'file';
}
