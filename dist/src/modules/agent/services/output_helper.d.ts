import * as interfaces from '../../../common/utils/interfaces';
import { IngestionOrchestratorService } from '../../ingestion/ingestion-orchestrator.service';
import { MdParserService } from '../../ingestion/services/md-parser.service';
import { MdxParserService } from '../../ingestion/services/mdx-parser.service';
import { OutputChunksService } from '../../ingestion/services/output_chunks.service';
import { TxtParserService } from '../../ingestion/services/txt-parser.service';
import { RouterAgent, RouterAgentResult } from './router.agent';
interface ParseDocumentsResult {
    success: true;
    totalFiles: {
        txt: number;
        md: number;
        mdx: number;
    };
    totalChunks: number;
    chunks: unknown[];
    ingestionResult: unknown;
}
export declare class OutputHelper {
    private readonly txtParserService;
    private readonly mdParserService;
    private readonly mdxParserService;
    private readonly outputChunksService;
    private readonly orchestrator;
    private readonly agent;
    constructor(txtParserService: TxtParserService, mdParserService: MdParserService, mdxParserService: MdxParserService, outputChunksService: OutputChunksService, orchestrator: IngestionOrchestratorService, agent: RouterAgent);
    private readonly pathToUpload;
    run(body: interfaces.RunRequest): Promise<RouterAgentResult>;
    parseDocuments(): Promise<ParseDocumentsResult>;
}
export {};
