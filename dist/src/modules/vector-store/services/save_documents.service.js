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
exports.VectorStoreService = void 0;
const common_1 = require("@nestjs/common");
const js_client_rest_1 = require("@qdrant/js-client-rest");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const crypto = __importStar(require("crypto"));
require("dotenv/config");
let VectorStoreService = class VectorStoreService {
    qdrant;
    prisma;
    constructor() {
        const pool = new pg_1.Pool({
            connectionString: process.env.DATABASE_URL,
        });
        const adapter = new adapter_pg_1.PrismaPg(pool);
        this.prisma = new client_1.PrismaClient({ adapter });
        this.qdrant = new js_client_rest_1.QdrantClient({
            url: process.env.QDRANT_URL || 'http://localhost:6333',
        });
    }
    async saveChunks(pgChunks, originalChunks, documentId) {
        console.log(`🔍 Saving ${pgChunks.length} chunks to Qdrant...`);
        await this.ensureCollection();
        const savedIds = [];
        const embeddingModel = process.env.EMBEDDING_MODEL || 'nomic-embed-text';
        let dbDocumentId;
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(documentId);
        if (isUUID) {
            dbDocumentId = documentId;
        }
        else {
            const hash = crypto.createHash('sha256').update(documentId).digest('hex');
            dbDocumentId = `${hash.substring(0, 8)}-${hash.substring(8, 12)}-${hash.substring(12, 16)}-${hash.substring(16, 20)}-${hash.substring(20, 32)}`;
        }
        const document = await this.prisma.document.upsert({
            where: { id: dbDocumentId },
            update: {},
            create: {
                id: dbDocumentId,
                source: documentId,
                title: documentId,
                content_hash: crypto.createHash('sha256').update(documentId).digest('hex'),
            },
        });
        console.log(`✅ Document ready: ${document.id}`);
        for (let i = 0; i < pgChunks.length; i++) {
            const pgChunk = pgChunks[i];
            const originalChunk = originalChunks[i];
            try {
                console.log(`🔄 Processing chunk ${pgChunk.id}...`);
                const embedding = await this.generateEmbedding(originalChunk.content);
                console.log(`✅ Generated embedding for chunk ${pgChunk.id}`);
                await this.qdrant.upsert('documents', {
                    points: [
                        {
                            id: pgChunk.id,
                            vector: embedding,
                            payload: {
                                document_id: document.id,
                                chunk_index: pgChunk.chunk_index,
                                source: originalChunk.source,
                                fileName: originalChunk.fileName,
                                chunkHash: originalChunk.chunkHash,
                                tags: this.extractTags(originalChunk.content),
                                created_at: new Date().toISOString(),
                            },
                        },
                    ],
                });
                console.log(`✅ Saved to Qdrant for chunk ${pgChunk.id}`);
                await this.prisma.$transaction(async (tx) => {
                    const chunk = await tx.documentChunk.upsert({
                        where: { id: pgChunk.id },
                        update: {
                            content: originalChunk.content,
                            chunk_index: pgChunk.chunk_index,
                            document_id: document.id,
                            token_count: originalChunk.content.length,
                        },
                        create: {
                            id: pgChunk.id,
                            document_id: document.id,
                            chunk_index: pgChunk.chunk_index,
                            content: originalChunk.content,
                            token_count: originalChunk.content.length,
                            created_at: new Date(),
                        },
                    });
                    console.log(`✅ Saved chunk to PostgreSQL: ${chunk.id}`);
                    const metadata = await tx.embeddingMetadata.upsert({
                        where: { chunk_id: pgChunk.id },
                        update: {
                            model: embeddingModel,
                            vector_db_id: `documents_${pgChunk.id}`,
                        },
                        create: {
                            chunk_id: pgChunk.id,
                            vector_db_id: `documents_${pgChunk.id}`,
                            model: embeddingModel,
                            created_at: new Date(),
                        },
                    });
                    console.log(`✅ Saved metadata to DB for chunk ${pgChunk.id}:`, metadata.id);
                });
                savedIds.push(pgChunk.id);
                if ((i + 1) % 100 === 0) {
                    console.log(`  ✓ Progress: ${i + 1}/${pgChunks.length} chunks`);
                }
            }
            catch (error) {
                console.error(`  ✗ Failed to save chunk ${pgChunk.id}:`, error.message);
            }
        }
        console.log(`✅ Saved ${savedIds.length}/${pgChunks.length} chunks to Qdrant`);
        return savedIds;
    }
    async searchSimilar(query, limit = 10) {
        const queryEmbedding = await this.generateEmbedding(query);
        const searchResult = await this.qdrant.search('documents', {
            vector: queryEmbedding,
            limit: limit,
            with_payload: true,
        });
        const chunkIds = searchResult.map(point => point.id);
        const metadata = await this.prisma.embeddingMetadata.findMany({
            where: {
                chunk_id: { in: chunkIds }
            },
            include: {
                chunk: {
                    include: {
                        document: true
                    }
                }
            }
        });
        return searchResult.map(point => ({
            ...point,
            metadata: metadata.find(m => m.chunk_id === point.id),
        }));
    }
    async deleteDocumentEmbeddings(documentId) {
        const chunks = await this.prisma.documentChunk.findMany({
            where: { document_id: documentId },
            select: { id: true }
        });
        const chunkIds = chunks.map(c => c.id);
        if (chunkIds.length === 0)
            return;
        await this.qdrant.delete('documents', {
            points: chunkIds,
        });
        await this.prisma.embeddingMetadata.deleteMany({
            where: {
                chunk_id: { in: chunkIds }
            }
        });
        console.log(`✅ Deleted embeddings for document ${documentId}`);
    }
    async getDocumentEmbeddingInfo(documentId) {
        const result = await this.prisma.documentChunk.findMany({
            where: { document_id: documentId },
            select: {
                id: true,
                content: true,
                chunk_index: true,
                embedding_metadata: {
                    select: {
                        model: true,
                        created_at: true,
                        vector_db_id: true
                    }
                }
            }
        });
        return {
            document_id: documentId,
            total_chunks: result.length,
            chunks_with_embeddings: result.filter(c => c.embedding_metadata).length,
            embedding_model: result[0]?.embedding_metadata?.model || null,
            chunks: result
        };
    }
    async ensureCollection() {
        try {
            const collections = await this.qdrant.getCollections();
            const exists = collections.collections.some((c) => c.name === 'documents');
            if (!exists) {
                await this.qdrant.createCollection('documents', {
                    vectors: {
                        size: 384,
                        distance: 'Cosine',
                    },
                });
                console.log('✅ Created Qdrant collection: documents');
            }
        }
        catch (error) {
            console.error('Failed to ensure collection:', error);
            throw error;
        }
    }
    async generateEmbedding(text) {
        try {
            const response = await fetch('http://localhost:11434/api/embeddings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: process.env.EMBEDDING_MODEL || 'nomic-embed-text',
                    prompt: text
                })
            });
            const data = await response.json();
            return data.embedding;
        }
        catch (error) {
            console.warn('⚠️ Using mock embedding - Ollama not available');
            return new Array(384).fill(0).map(() => Math.random() - 0.5);
        }
    }
    extractTags(content) {
        const tags = [];
        const words = content.toLowerCase().split(/\s+/);
        const tagRules = {
            programming: ['nestjs', 'nodejs', 'typescript', 'javascript', 'python'],
            database: ['database', 'postgresql', 'redis', 'mongodb', 'sql'],
            api: ['api', 'rest', 'graphql', 'http', 'endpoint'],
            devops: ['docker', 'kubernetes', 'deployment', 'ci/cd'],
            frontend: ['react', 'vue', 'angular', 'html', 'css'],
        };
        for (const [tag, keywords] of Object.entries(tagRules)) {
            if (words.some(w => keywords.includes(w))) {
                tags.push(tag);
            }
        }
        return tags;
    }
    async onModuleDestroy() {
        await this.prisma.$disconnect();
        console.log('VectorStoreService shutting down...');
    }
};
exports.VectorStoreService = VectorStoreService;
exports.VectorStoreService = VectorStoreService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], VectorStoreService);
//# sourceMappingURL=save_documents.service.js.map