import { Injectable } from '@nestjs/common';
import { RunRequest } from '../../../common/utils/interfaces';
import { OutputHelper } from './output_helper';
import { OllamaFetch } from '../../../common/utils/OllamaFetch';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PrismaClient, Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as crypto from 'crypto';
import { Redis } from 'ioredis';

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

interface CachePayload {
  chunks: RagChunk[];
  queryId: string;
}

export interface AgentAnswer {
  answer: string;
  _metadata: Record<string, unknown>;
}

@Injectable()
export class OutputPrompt {
  private prisma: PrismaClient;
  private redis: Redis;

  constructor(
    private readonly outputHelper: OutputHelper,
    readonly ollamaFetch: OllamaFetch,
    private readonly httpService: HttpService,
  ) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });

    this.redis = new Redis({
      host: process.env.REDIS_HOST ?? 'redis',
      port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
    });
  }

  async start(body: RunRequest & { userId?: string }): Promise<AgentAnswer> {
    const query = body.query;
    const userId = body.userId ?? 'e4c26c29-4e9a-4de8-bcb1-d37288326572';

    if (!query) {
      throw new Error('Missing required field: query');
    }

    console.log(`🔍 Processing query: "${query.substring(0, 50)}..."`);

    const agentRun = await this.prisma.agentRun.create({
      data: {
        user_id: userId,
        status: 'processing',
        plan: { query, startedAt: new Date().toISOString() },
        created_at: new Date(),
      },
    });
    console.log(`📝 AgentRun created: ${agentRun.id}`);

    const startTime = Date.now();

    try {
      const queryHash = this.createHash(query);
      const cacheKey = `rag:${queryHash}`;
      const cachedResult = await this.redis.get(cacheKey);

      await this.recordStep(agentRun.id, 'cache_check', { query, queryHash }, { hit: !!cachedResult }, startTime);

      let dbDocs: RagChunk[] = [];
      let usedCache = false;
      let queryRecordId = '';

      if (cachedResult) {
        console.log('⚡ FAST CACHE HIT from Redis!');
        usedCache = true;
        const parsed = this.safeParseJson<CachePayload>(cachedResult);
        dbDocs = parsed?.chunks ?? [];
        queryRecordId = parsed?.queryId ?? '';
      } else {
        const cachedQuery = await this.prisma.ragQuery.findFirst({
          where: { query_hash: queryHash, embedding_cached: true },
          include: {
            results: {
              include: {
                chunk: {
                  include: { embedding_metadata: true, document: true },
                },
              },
              orderBy: { score: 'desc' },
              take: 10,
            },
          },
        });

        await this.recordStep(
          agentRun.id,
          'postgres_cache_check',
          { queryHash },
          { hit: !!cachedQuery, resultsCount: cachedQuery?.results.length ?? 0 },
          startTime,
        );

        if (cachedQuery && cachedQuery.results.length > 0) {
          console.log('💾 PostgreSQL CACHE HIT!');
          usedCache = true;
          queryRecordId = cachedQuery.id;
          dbDocs = cachedQuery.results.map((result) => ({
            id: result.chunk.id,
            content: result.chunk.content,
            text: result.chunk.content,
            score: result.score,
            rerank_score: result.rerank_score,
            document_id: result.chunk.document_id,
            chunk_index: result.chunk.chunk_index,
            embedding_model: result.chunk.embedding_metadata?.model ?? null,
            vector_db_id: result.chunk.embedding_metadata?.vector_db_id ?? null,
            document_title: result.chunk.document?.title ?? null,
          }));

          await this.redis.setex(cacheKey, 300, JSON.stringify({ chunks: dbDocs, queryId: queryRecordId }));
        } else {
          console.log('🔍 No cache - performing vector search in Qdrant');
          const newQuery = await this.prisma.ragQuery.create({
            data: {
              user_id: userId,
              query,
              query_hash: queryHash,
              embedding_cached: false,
              created_at: new Date(),
            },
          });

          queryRecordId = newQuery.id;
          dbDocs = await this.searchInQdrant(query);

          await this.recordStep(
            agentRun.id,
            'qdrant_search',
            { query, queryHash },
            { chunksFound: dbDocs.length, queryId: queryRecordId },
            startTime,
          );

          await Promise.all(
            dbDocs.map((chunk) =>
              this.prisma.ragResult.create({
                data: {
                  query_id: queryRecordId,
                  chunk_id: chunk.id,
                  score: chunk.score ?? 0.5,
                  rerank_score: chunk.rerank_score ?? null,
                },
              }),
            ),
          );

          await this.redis.setex(cacheKey, 300, JSON.stringify({ chunks: dbDocs.slice(0, 5), queryId: queryRecordId }));
        }
      }

      const result = await this.generateAnswer(query, dbDocs, body, usedCache, queryRecordId, agentRun.id, startTime);

      await this.prisma.agentRun.update({
        where: { id: agentRun.id },
        data: {
          status: 'completed',
          result: {
            answer: result.answer,
            metadata: result._metadata,
            totalLatencyMs: Date.now() - startTime,
          } as Prisma.InputJsonValue,
        },
      });

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      await this.prisma.agentRun.update({
        where: { id: agentRun.id },
        data: {
          status: 'failed',
          result: { error: errorMessage } as Prisma.InputJsonValue,
        },
      });

      await this.prisma.agentStep.create({
        data: {
          run_id: agentRun.id,
          step_type: 'error',
          input: { query: body.query },
          output: { error: errorMessage },
          latency_ms: Date.now() - startTime,
          created_at: new Date(),
        },
      });

      throw error;
    }
  }

  private createHash(value: string): string {
    return crypto.createHash('sha256').update(value).digest('hex');
  }

  private safeParseJson<T>(payload: string): T | null {
    try {
      return JSON.parse(payload) as T;
    } catch {
      return null;
    }
  }

  private async recordStep(
    runId: string,
    stepType: string,
    input: Record<string, unknown>,
    output: Record<string, unknown>,
    startTime: number,
  ): Promise<void> {
    await this.prisma.agentStep.create({
      data: {
        run_id: runId,
        step_type: stepType,
        input: input as Prisma.InputJsonValue,
        output: output as Prisma.InputJsonValue,
        latency_ms: Date.now() - startTime,
        created_at: new Date(),
      },
    });
  }

  private async searchInQdrant(query: string): Promise<RagChunk[]> {
    const chunksWithEmbeddings = await this.prisma.documentChunk.findMany({
      where: { embedding_metadata: { isNot: null } },
      include: { embedding_metadata: true, document: true },
      take: 50,
    });

    console.log(`📚 Found ${chunksWithEmbeddings.length} chunks with embeddings`);
    console.log('ℹ️ Real Qdrant search not implemented - using all chunks');

    return chunksWithEmbeddings.map((chunk) => ({
      id: chunk.id,
      content: chunk.content,
      text: chunk.content,
      score: 0.5,
      document_id: chunk.document_id,
      chunk_index: chunk.chunk_index,
      embedding_model: chunk.embedding_metadata?.model ?? null,
      vector_db_id: chunk.embedding_metadata?.vector_db_id ?? null,
      document_title: chunk.document?.title ?? null,
    }));
  }

  private async generateAnswer(
    query: string,
    dbDocs: RagChunk[],
    body: RunRequest,
    usedCache: boolean,
    queryRecordId: string,
    agentRunId: string,
    startTime: number,
  ): Promise<AgentAnswer> {
    const webResult = await this.outputHelper.run(body);
    const webResults = webResult.type === 'text' ? webResult.content : '';
    const TOP_K_CHUNKS = 5;
    let finalDocs = dbDocs;

    const rerankStart = Date.now();
    if (finalDocs.length > 0) {
      try {
        const documents = finalDocs.map((chunk) => chunk.content);
        const rerankPayload = { query, documents, top_k: TOP_K_CHUNKS };
        const pythonUrl = process.env.PYTHON_RERANKER_URL ?? 'http://python_ai_service:8000';
        const response = await firstValueFrom(this.httpService.post(`${pythonUrl}/rerank`, rerankPayload));

        const rerankedResults = response.data?.results ?? [];
        const relevantChunks: RagChunk[] = [];

        for (let index = 0; index < rerankedResults.length; index += 1) {
          const reranked = rerankedResults[index];
          const originalChunk = finalDocs.find((chunk) => chunk.content === reranked.text);
          if (!originalChunk) continue;

          relevantChunks.push({
            ...originalChunk,
            rerank_score: reranked.score,
            relevance_position: index + 1,
          });

          await this.prisma.ragResult.updateMany({
            where: { query_id: queryRecordId, chunk_id: originalChunk.id },
            data: { rerank_score: reranked.score, score: reranked.score },
          });
        }

        finalDocs = relevantChunks;
        console.log(`✅ Reranking complete: ${finalDocs.length} chunks`);

        if (!usedCache) {
          await this.prisma.ragQuery.update({
            where: { id: queryRecordId },
            data: { embedding_cached: true },
          });
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error('⚠️ Reranker unavailable:', message);
        if (finalDocs.length > TOP_K_CHUNKS) {
          finalDocs = finalDocs.slice(0, TOP_K_CHUNKS);
        }
      }
    }

    await this.recordStep(
      agentRunId,
      'reranking',
      { query, chunksCount: dbDocs.length },
      { rerankedCount: finalDocs.length },
      rerankStart,
    );

    const ollamaStart = Date.now();
    const finalAnswer = await this.ollamaFetch.start({
      query,
      dbDocs: finalDocs,
      webResults,
      useRag: true,
    });

    await this.prisma.agentStep.create({
      data: {
        run_id: agentRunId,
        step_type: 'ollama_generation',
        input: { query, chunksCount: finalDocs.length, usedCache } as Prisma.InputJsonValue,
        output: {
          answerLength: typeof finalAnswer === 'string'
            ? finalAnswer.length
            : JSON.stringify(finalAnswer).length,
        } as Prisma.InputJsonValue,
        latency_ms: Date.now() - ollamaStart,
        created_at: new Date(),
      },
    });

    const metadata: Record<string, unknown> = {
      usedCache,
      chunksCount: finalDocs.length,
      queryId: queryRecordId,
      timestamp: new Date().toISOString(),
    };

    return {
      answer: typeof finalAnswer === 'string'
        ? finalAnswer
        : JSON.stringify(finalAnswer),
      _metadata: metadata,
    };
  }
}
