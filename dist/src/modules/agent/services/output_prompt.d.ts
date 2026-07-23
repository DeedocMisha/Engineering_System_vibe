import { RunRequest } from '../../../common/utils/interfaces';
import { OutputHelper } from './output_helper';
import { OllamaFetch } from '../../../common/utils/OllamaFetch';
import { HttpService } from '@nestjs/axios';
export interface RagChunk {
    id: string;
    content: string;
    text?: string;
    score?: number;
    rerank_score?: number | null;
    document_id?: string;
    chunk_index?: number;
    embedding_model?: string | null;
    vector_db_id?: string | null;
    document_title?: string | null;
    relevance_position?: number;
}
export interface AgentAnswer {
    answer: string;
    _metadata: Record<string, unknown>;
}
export declare class OutputPrompt {
    private readonly outputHelper;
    readonly ollamaFetch: OllamaFetch;
    private readonly httpService;
    private prisma;
    private redis;
    constructor(outputHelper: OutputHelper, ollamaFetch: OllamaFetch, httpService: HttpService);
    start(body: RunRequest & {
        userId?: string;
    }): Promise<AgentAnswer>;
    private createHash;
    private safeParseJson;
    private recordStep;
    private searchInQdrant;
    private generateAnswer;
}
