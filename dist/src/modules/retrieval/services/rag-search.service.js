"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RAGSearchService = void 0;
const common_1 = require("@nestjs/common");
const js_client_rest_1 = require("@qdrant/js-client-rest");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const rag_cache_1 = require("../../redis/rag.cache");
let RAGSearchService = class RAGSearchService {
    qdrant;
    prisma;
    ollamaUrl;
    constructor() {
        const pool = new pg_1.Pool({
            connectionString: process.env.DATABASE_URL,
        });
        const adapter = new adapter_pg_1.PrismaPg(pool);
        this.prisma = new client_1.PrismaClient({ adapter });
        this.qdrant = new js_client_rest_1.QdrantClient({
            url: process.env.QDRANT_URL || 'http://localhost:6333',
        });
        this.ollamaUrl = process.env.OLLAMA_URL || 'http://ollama:11434';
        console.log(`🔧 Ollama URL: ${this.ollamaUrl}`);
    }
    async search(query, options) {
        const { limit = 5, scoreThreshold = 0.5, skipCache = false } = options || {};
        if (!skipCache) {
            const cachedChunks = await rag_cache_1.RAGCache.get(query);
            if (cachedChunks && cachedChunks.length > 0) {
                console.log(`✅ [CACHE HIT] Найдено в Redis: "${query.substring(0, 50)}..."`);
                const chunks = await this.prisma.documentChunk.findMany({
                    where: { id: { in: cachedChunks } },
                    include: {
                        document: { select: { title: true, source: true } }
                    }
                });
                return chunks.map(chunk => ({
                    id: chunk.id,
                    content: chunk.content,
                    score: 1.0,
                    documentTitle: chunk.document.title,
                    source: chunk.document.source,
                    chunkIndex: chunk.chunk_index,
                }));
            }
            console.log(`❌ [CACHE MISS] Нет в Redis: "${query.substring(0, 50)}..."`);
        }
        console.log(`🧠 Генерация эмбеддинга через Ollama для: "${query.substring(0, 50)}..."`);
        const queryEmbedding = await this.generateEmbedding(query);
        if (!queryEmbedding || queryEmbedding.length === 0) {
            console.error(`❌ Не удалось сгенерировать эмбеддинг`);
            return [];
        }
        console.log(`✅ Эмбеддинг создан, размерность: ${queryEmbedding.length}`);
        console.log(`🔍 [QDRANT] Поиск...`);
        const vectorResults = await this.qdrant.search('documents', {
            vector: queryEmbedding,
            limit: limit,
            with_payload: true,
            score_threshold: scoreThreshold,
        });
        console.log(`📊 Найдено ${vectorResults.length} результатов в Qdrant (порог: ${scoreThreshold})`);
        if (vectorResults.length === 0) {
            if (scoreThreshold > 0.3) {
                console.log(`🔄 Пробуем с порогом 0.3...`);
                const fallbackResults = await this.qdrant.search('documents', {
                    vector: queryEmbedding,
                    limit: limit,
                    with_payload: true,
                    score_threshold: 0.3,
                });
                if (fallbackResults.length > 0) {
                    console.log(`📊 Найдено ${fallbackResults.length} результатов с порогом 0.3`);
                    vectorResults.push(...fallbackResults);
                }
            }
            if (vectorResults.length === 0) {
                console.log(`⚠️ Ничего не найдено в Qdrant`);
                return [];
            }
        }
        const chunkIds = vectorResults.map(r => r.id);
        const chunks = await this.prisma.documentChunk.findMany({
            where: { id: { in: chunkIds } },
            include: {
                document: { select: { title: true, source: true } }
            }
        });
        const results = chunks.map(chunk => {
            const vectorResult = vectorResults.find(v => v.id === chunk.id);
            return {
                id: chunk.id,
                content: chunk.content,
                score: vectorResult?.score || 0,
                documentTitle: chunk.document.title,
                source: chunk.document.source,
                chunkIndex: chunk.chunk_index,
            };
        });
        results.sort((a, b) => b.score - a.score);
        if (results.length > 0) {
            const chunkIdsForCache = results.map(r => r.id);
            await rag_cache_1.RAGCache.set(query, chunkIdsForCache);
        }
        return results;
    }
    async generateEmbedding(text) {
        const embeddingModel = process.env.EMBEDDING_MODEL || 'all-minilm';
        try {
            const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: embeddingModel,
                    prompt: text.substring(0, 64),
                }),
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Ollama API error (${response.status}): ${errorText}`);
            }
            const data = await response.json();
            if (!data.embedding || !Array.isArray(data.embedding)) {
                throw new Error('Invalid embedding response from Ollama');
            }
            console.log(`✅ Эмбеддинг создан через модель: ${embeddingModel}`);
            return data.embedding;
        }
        catch (error) {
            console.error(`❌ Ollama embedding error:`, error.message);
            console.error(`   Проверьте: docker exec -it ollama ollama list`);
            console.error(`   Установите модель: docker exec -it ollama ollama pull ${embeddingModel}`);
            throw error;
        }
    }
    async onModuleDestroy() {
        await this.prisma.$disconnect();
    }
};
exports.RAGSearchService = RAGSearchService;
exports.RAGSearchService = RAGSearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], RAGSearchService);
//# sourceMappingURL=rag-search.service.js.map