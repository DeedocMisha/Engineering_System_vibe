"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutputPrompt = void 0;
const common_1 = require("@nestjs/common");
const output_helper_1 = require("./output_helper");
const OllamaFetch_1 = require("../../../common/utils/OllamaFetch");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const crypto = __importStar(require("crypto"));
const ioredis_1 = require("ioredis");
let OutputPrompt = class OutputPrompt {
    outputHelper;
    ollamaFetch;
    httpService;
    prisma;
    redis;
    constructor(outputHelper, ollamaFetch, httpService) {
        this.outputHelper = outputHelper;
        this.ollamaFetch = ollamaFetch;
        this.httpService = httpService;
        const pool = new pg_1.Pool({
            connectionString: process.env.DATABASE_URL,
        });
        const adapter = new adapter_pg_1.PrismaPg(pool);
        this.prisma = new client_1.PrismaClient({ adapter });
        this.redis = new ioredis_1.Redis({
            host: process.env.REDIS_HOST ?? 'redis',
            port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
        });
    }
    async start(body) {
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
            let dbDocs = [];
            let usedCache = false;
            let queryRecordId = '';
            if (cachedResult) {
                console.log('⚡ FAST CACHE HIT from Redis!');
                usedCache = true;
                const parsed = this.safeParseJson(cachedResult);
                dbDocs = parsed?.chunks ?? [];
                queryRecordId = parsed?.queryId ?? '';
            }
            else {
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
                await this.recordStep(agentRun.id, 'postgres_cache_check', { queryHash }, { hit: !!cachedQuery, resultsCount: cachedQuery?.results.length ?? 0 }, startTime);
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
                }
                else {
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
                    await this.recordStep(agentRun.id, 'qdrant_search', { query, queryHash }, { chunksFound: dbDocs.length, queryId: queryRecordId }, startTime);
                    await Promise.all(dbDocs.map((chunk) => this.prisma.ragResult.create({
                        data: {
                            query_id: queryRecordId,
                            chunk_id: chunk.id,
                            score: chunk.score ?? 0.5,
                            rerank_score: chunk.rerank_score ?? null,
                        },
                    })));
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
                    },
                },
            });
            return result;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            await this.prisma.agentRun.update({
                where: { id: agentRun.id },
                data: {
                    status: 'failed',
                    result: { error: errorMessage },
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
    createHash(value) {
        return crypto.createHash('sha256').update(value).digest('hex');
    }
    safeParseJson(payload) {
        try {
            return JSON.parse(payload);
        }
        catch {
            return null;
        }
    }
    async recordStep(runId, stepType, input, output, startTime) {
        await this.prisma.agentStep.create({
            data: {
                run_id: runId,
                step_type: stepType,
                input: input,
                output: output,
                latency_ms: Date.now() - startTime,
                created_at: new Date(),
            },
        });
    }
    async searchInQdrant(query) {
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
    async generateAnswer(query, dbDocs, body, usedCache, queryRecordId, agentRunId, startTime) {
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
                const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${pythonUrl}/rerank`, rerankPayload));
                const rerankedResults = response.data?.results ?? [];
                const relevantChunks = [];
                for (let index = 0; index < rerankedResults.length; index += 1) {
                    const reranked = rerankedResults[index];
                    const originalChunk = finalDocs.find((chunk) => chunk.content === reranked.text);
                    if (!originalChunk)
                        continue;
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
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                console.error('⚠️ Reranker unavailable:', message);
                if (finalDocs.length > TOP_K_CHUNKS) {
                    finalDocs = finalDocs.slice(0, TOP_K_CHUNKS);
                }
            }
        }
        await this.recordStep(agentRunId, 'reranking', { query, chunksCount: dbDocs.length }, { rerankedCount: finalDocs.length }, rerankStart);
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
                input: { query, chunksCount: finalDocs.length, usedCache },
                output: {
                    answerLength: typeof finalAnswer === 'string'
                        ? finalAnswer.length
                        : JSON.stringify(finalAnswer).length,
                },
                latency_ms: Date.now() - ollamaStart,
                created_at: new Date(),
            },
        });
        const metadata = {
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
};
exports.OutputPrompt = OutputPrompt;
exports.OutputPrompt = OutputPrompt = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [output_helper_1.OutputHelper,
        OllamaFetch_1.OllamaFetch,
        axios_1.HttpService])
], OutputPrompt);
//# sourceMappingURL=output_prompt.js.map