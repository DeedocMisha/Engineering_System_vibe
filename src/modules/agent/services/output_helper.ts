import { Injectable } from '@nestjs/common';
import * as interfaces from '../../../common/utils/interfaces';
import { IngestionOrchestratorService } from '../../ingestion/ingestion-orchestrator.service';
import { MdParserService } from '../../ingestion/services/md-parser.service';
import { MdxParserService } from '../../ingestion/services/mdx-parser.service';
import {
  OutputChunksService,
  ParsedDocument as OutputChunksParsedDocument,
} from '../../ingestion/services/output_chunks.service';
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

@Injectable()
export class OutputHelper {
  constructor(
    private readonly txtParserService: TxtParserService,
    private readonly mdParserService: MdParserService,
    private readonly mdxParserService: MdxParserService,
    private readonly outputChunksService: OutputChunksService,
    private readonly orchestrator: IngestionOrchestratorService,
    private readonly agent: RouterAgent,
  ) {}

  private readonly pathToUpload = process.env.UPLOAD_PATH ?? '/app/uploads';

  async run(body: interfaces.RunRequest): Promise<RouterAgentResult> {
    return this.agent.execute({
      query: body.query,
      durationMs: body.durationMs ?? 60000,
      mode: body.mode ?? 'text',
    });
  }

  async parseDocuments(): Promise<ParseDocumentsResult> {
    const [txtDocs, mdDocs, mdxDocs] = await Promise.all([
      this.txtParserService.parseDirectory(this.pathToUpload),
      this.mdParserService.parseDirectory(this.pathToUpload),
      this.mdxParserService.parseDirectory(this.pathToUpload),
    ]);

    const normalizeToOutputFormat = (
      doc: {
        fileName: string;
        path: string;
        content: string;
        metadata: Record<string, unknown>;
      },
    ): OutputChunksParsedDocument => ({
      fileName: doc.fileName,
      path: doc.path,
      content: doc.content,
      chunks: [],
      metadata: {
        size: Number(doc.metadata?.size ?? 0),
        type: String(doc.metadata?.type ?? ''),
        lastModified:
          doc.metadata?.lastModified instanceof Date
            ? doc.metadata.lastModified
            : new Date(),
        totalChunks: 0,
      },
    });

    const normalizedTxtDocs = txtDocs.map(normalizeToOutputFormat);
    const normalizedMdDocs = mdDocs.map(normalizeToOutputFormat);
    const normalizedMdxDocs = mdxDocs.map(normalizeToOutputFormat);

    const allDocs: OutputChunksParsedDocument[][] = [
      normalizedTxtDocs,
      normalizedMdDocs,
      normalizedMdxDocs,
    ];

    const chunks = await this.outputChunksService.createChunks(allDocs);
    const ingestionResult = await this.orchestrator.processChunks(chunks);

    return {
      success: true,
      totalFiles: {
        txt: txtDocs.length,
        md: mdDocs.length,
        mdx: mdxDocs.length,
      },
      totalChunks: chunks.length,
      chunks,
      ingestionResult,
    };
  }
}
