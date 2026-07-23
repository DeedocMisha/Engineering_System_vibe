// /home/deedoc/Projects/AI/Engineering_System_vibe/src/modules/retrieval/retrieval.module.ts

import { Module } from '@nestjs/common';
import { RetrievalController } from './retrieval.controller';
import { RAGSearchService } from './services/rag-search.service';

@Module({
  controllers: [RetrievalController],
  providers: [RAGSearchService],
  exports: [RAGSearchService],
})
export class RetrievalModule {}
