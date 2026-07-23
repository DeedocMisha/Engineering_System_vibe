import { OutputHelper } from '../../modules/agent/services/output_helper';
interface OllamaRequest {
    query: string;
    dbDocs?: Array<{
        content?: string;
        text?: string;
    }>;
    webResults?: string;
    useRag?: boolean;
}
export declare class OllamaFetch {
    private readonly outputHelper;
    private promptTemplate;
    constructor(outputHelper: OutputHelper);
    start(body: OllamaRequest & {
        durationMs?: number;
        mode?: 'text' | 'file';
    }): Promise<string>;
    private formatDocuments;
    private callOllamaWithRetry;
    private callOllama;
    private sleep;
}
export {};
