export declare class DocumentChunkDto {
    id: string;
    document_id: string;
    chunk_index: number;
    content: string;
    token_count: number;
    embedding_id: string | null;
    metadata: Record<string, unknown> | null;
    created_at: string;
}
