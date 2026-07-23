import { TxtParserService } from './modules/ingestion/services/txt-parser.service';
import { MdParserService } from './modules/ingestion/services/md-parser.service';
import { MdxParserService } from './modules/ingestion/services/mdx-parser.service';
import { OutputChunksService } from './modules/ingestion/services/output_chunks.service';
import { IngestionOrchestratorService } from './modules/ingestion/ingestion-orchestrator.service';
import { RouterAgent } from './modules/agent/services/router.agent';
import { OutputPrompt } from './modules/agent/services/output_prompt';
import * as interfaces from './common/utils/interfaces';
export declare class AppController {
    private readonly txtParserService;
    private readonly mdParserService;
    private readonly mdxParserService;
    private readonly outputChunksService;
    private readonly orchestrator;
    private readonly agent;
    private readonly outputPrompt;
    constructor(txtParserService: TxtParserService, mdParserService: MdParserService, mdxParserService: MdxParserService, outputChunksService: OutputChunksService, orchestrator: IngestionOrchestratorService, agent: RouterAgent, outputPrompt: OutputPrompt);
    private readonly path_to_upload;
    calc(body: interfaces.RunRequest): Promise<unknown>;
    test(): string;
    run(body: interfaces.RunRequest): Promise<unknown>;
    parseDocuments(): Promise<{
        success: boolean;
        totalFiles: {
            txt: number;
            md: number;
            mdx: number;
        };
        totalChunks: number;
        chunks: import("./modules/ingestion/services/output_chunks.service").RAGChunk[];
        ingestionResult: {
            success: boolean;
            totalChunks: number;
            documentsProcessed: number;
        };
    }>;
}
