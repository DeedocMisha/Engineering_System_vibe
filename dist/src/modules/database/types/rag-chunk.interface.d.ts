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
    embedding?: number[];
}
