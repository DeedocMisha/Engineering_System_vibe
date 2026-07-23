import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AppController } from './app.controller';
import { IngestionModule } from './modules/ingestion/ingestion.module';
import { RetrievalModule } from './modules/retrieval/retrieval.module';
import { AuthModule } from './modules/auth/auth.module';
import { RouterAgent } from './modules/agent/services/router.agent';
import { WebMonitorAgent } from './modules/agent/services/web-monitor.agent';
import { OutputPrompt } from './modules/agent/services/output_prompt';
import { OutputHelper } from './modules/agent/services/output_helper';
import { OllamaFetch } from './common/utils/OllamaFetch';

@Module({
  imports: [
    IngestionModule,
    RetrievalModule,
    AuthModule,
    HttpModule,
  ],
  controllers: [AppController],
  providers: [
    WebMonitorAgent,
    RouterAgent,
    OutputPrompt,
    OutputHelper,
    OllamaFetch,
  ],
})
export class AppModule {}
