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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetrievalController = void 0;
const common_1 = require("@nestjs/common");
const rag_search_service_1 = require("./services/rag-search.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
let RetrievalController = class RetrievalController {
    ragSearch;
    prisma;
    constructor(ragSearch) {
        this.ragSearch = ragSearch;
        const pool = new pg_1.Pool({
            connectionString: process.env.DATABASE_URL,
        });
        const adapter = new adapter_pg_1.PrismaPg(pool);
        this.prisma = new client_1.PrismaClient({ adapter });
    }
    async search(body) {
        const { query, limit = 5 } = body;
        if (!query || query.trim().length === 0) {
            return { error: 'Query is required' };
        }
        const results = await this.ragSearch.search(query, { limit });
        return {
            success: true,
            query: query,
            results: results.map((r) => ({
                id: r.id,
                content: r.content.substring(0, 500) + (r.content.length > 500 ? '...' : ''),
                fullContent: r.content,
                score: r.score,
                source: r.documentTitle,
                documentId: r.source,
                chunkIndex: r.chunkIndex,
            })),
            total: results.length,
        };
    }
    async searchGet(query, limit) {
        if (!query) {
            return { error: 'Query parameter "q" is required' };
        }
        const results = await this.ragSearch.search(query, {
            limit: limit ? parseInt(limit) : 5,
        });
        return {
            success: true,
            query: query,
            results: results.map((r) => ({
                id: r.id,
                content: r.content.substring(0, 500),
                score: r.score,
                source: r.documentTitle,
                documentId: r.source,
            })),
            total: results.length,
        };
    }
    async getFullDocument(chunkId) {
        const chunk = await this.prisma.documentChunk.findUnique({
            where: { id: chunkId },
            include: {
                document: { include: { chunks: { orderBy: { chunk_index: 'asc' } } } },
            },
        });
        if (!chunk)
            return { error: 'Chunk not found' };
        const fullText = chunk.document.chunks.map((c) => c.content).join('\n');
        return {
            documentId: chunk.document.id,
            title: chunk.document.title,
            source: chunk.document.source,
            content: fullText,
        };
    }
    async clearCache() {
        return { success: true, message: 'Cache cleared' };
    }
};
exports.RetrievalController = RetrievalController;
__decorate([
    (0, common_1.Post)('search'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RetrievalController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], RetrievalController.prototype, "searchGet", null);
__decorate([
    (0, common_1.Get)('document/:chunkId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('chunkId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RetrievalController.prototype, "getFullDocument", null);
__decorate([
    (0, common_1.Post)('cache/clear'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RetrievalController.prototype, "clearCache", null);
exports.RetrievalController = RetrievalController = __decorate([
    (0, common_1.Controller)('retrieval'),
    __metadata("design:paramtypes", [rag_search_service_1.RAGSearchService])
], RetrievalController);
//# sourceMappingURL=retrieval.controller.js.map