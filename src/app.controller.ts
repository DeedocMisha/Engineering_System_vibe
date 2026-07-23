import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TxtParserService } from './modules/ingestion/services/txt-parser.service';
import { MdParserService } from './modules/ingestion/services/md-parser.service';
import { MdxParserService } from './modules/ingestion/services/mdx-parser.service';
import {
  OutputChunksService,
  ParsedDocument as OutputChunksParsedDocument,
} from './modules/ingestion/services/output_chunks.service';
import { IngestionOrchestratorService } from './modules/ingestion/ingestion-orchestrator.service';
import { RouterAgent } from './modules/agent/services/router.agent';
import { OutputPrompt } from './modules/agent/services/output_prompt';
import { JwtAuthGuard } from './modules/auth/jwt-auth.guard';
import * as interfaces from './common/utils/interfaces';
import { Traced } from './common/decorators/traced.decorator';

@Controller()
export class AppController {
  constructor(
    private readonly txtParserService: TxtParserService,
    private readonly mdParserService: MdParserService,
    private readonly mdxParserService: MdxParserService,
    private readonly outputChunksService: OutputChunksService,
    private readonly orchestrator: IngestionOrchestratorService,
    private readonly agent: RouterAgent,
    private readonly outputPrompt: OutputPrompt,
  ) {}

  private readonly path_to_upload = process.env.UPLOAD_PATH || '/app/uploads';

  @Post('getData')
  @UseGuards(JwtAuthGuard)
  async calc(@Body() body: interfaces.RunRequest): Promise<unknown> {
    return this.outputPrompt.start(body);
  }

  @Get('Tets')
  @Traced()
  test() {
    return 'Hello!';
  }

  @Post('run')
  @UseGuards(JwtAuthGuard)
  async run(@Body() body: interfaces.RunRequest): Promise<unknown> {
    return this.agent.execute({
      query: body.query,
      durationMs: body.durationMs || 60000,
      mode: body.mode || 'text',
    });
  }

  @Get('parser')
  @UseGuards(JwtAuthGuard)
  async parseDocuments() {
    // 1. Получаем данные от всех парсеров
    const [txtDocs, mdDocs, mdxDocs] = await Promise.all([
      this.txtParserService.parseDirectory(this.path_to_upload),
      this.mdParserService.parseDirectory(this.path_to_upload),
      this.mdxParserService.parseDirectory(this.path_to_upload),
    ]);

    // 2. Приводим к формату для OutputChunksService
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

    // 4. Объединяем все документы
    const allDocs: OutputChunksParsedDocument[][] = [
      normalizedTxtDocs,
      normalizedMdDocs,
      normalizedMdxDocs,
    ];

    // 5. Создаем чанки через OutputChunksService
    const chunks = await this.outputChunksService.createChunks(allDocs);

    // 6. Сохраняем чанки через оркестратор (PostgreSQL + Qdrant)
    const result = await this.orchestrator.processChunks(chunks);

    // 7. Возвращаем результат
    return {
      success: true,
      totalFiles: {
        txt: txtDocs.length,
        md: mdDocs.length,
        mdx: mdxDocs.length,
      },
      totalChunks: chunks.length,
      chunks: chunks,
      ingestionResult: result,
    };
  }
}
