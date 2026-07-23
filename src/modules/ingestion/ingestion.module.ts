import { Module } from '@nestjs/common';
import { TxtParserService } from './services/txt-parser.service';
import { MdParserService } from './services/md-parser.service';
import { MdxParserService } from './services/mdx-parser.service';
import { DocumentParserService } from './services/image-parser.service';
import { OutputChunksService } from './services/output_chunks.service';
import { DocumentStorageService } from '../database/save_documents.service';
import { IngestionOrchestratorService } from './ingestion-orchestrator.service';
import { VectorStoreService } from '../vector-store/services/save_documents.service';

@Module({
  providers: [
    TxtParserService,
    MdParserService,
    MdxParserService,
    DocumentParserService,
    OutputChunksService,
    DocumentStorageService,
    VectorStoreService,
    IngestionOrchestratorService,
  ],
  exports: [
    TxtParserService,
    MdParserService,
    MdxParserService,
    OutputChunksService,
    DocumentParserService,
    DocumentStorageService,
    IngestionOrchestratorService,
  ],
})
export class IngestionModule {}
