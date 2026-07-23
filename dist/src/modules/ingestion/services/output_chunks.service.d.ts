export interface ParsedDocument {
    fileName: string;
    path: string;
    content: string;
    chunks: string[];
    metadata: {
        size: number;
        encoding?: string;
        lastModified: Date;
        type: string;
        totalChunks: number;
    };
}
export interface RAGChunk {
    id: string;
    content: string;
    fileName: string;
    source: string;
    fileHash: string;
    chunkHash: string;
    metadata: {
        size: number;
        type: string;
        lastModified: Date;
        chunkIndex: number;
        totalChunks: number;
    };
}
export declare class OutputChunksService {
    private readonly CHUNK_SIZE;
    private readonly CHUNK_OVERLAP;
    createChunks(data: ParsedDocument[][]): RAGChunk[];
    private smartChunking;
    private findBreakPoint;
    private hash;
    private generateId;
}
