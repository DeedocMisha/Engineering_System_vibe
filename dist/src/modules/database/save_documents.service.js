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
exports.DocumentStorageService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const js_client_rest_1 = require("@qdrant/js-client-rest");
require("dotenv/config");
let DocumentStorageService = class DocumentStorageService {
    prisma;
    qdrant;
    ollamaUrl;
    embeddingModel;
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
        this.embeddingModel = process.env.EMBEDDING_MODEL || 'all-minilm';
        console.log(`🔧 DocumentStorageService initialized`);
        console.log(`   Ollama URL: ${this.ollamaUrl}`);
        console.log(`   Embedding model: ${this.embeddingModel}`);
    }
    async saveChunks(chunks) {
        if (!chunks || chunks.length === 0)
            return [];
        console.log(`📦 Saving ${chunks.length} chunks to database...`);
        const chunksByDocument = new Map();
        for (const chunk of chunks) {
            if (!chunksByDocument.has(chunk.fileHash)) {
                chunksByDocument.set(chunk.fileHash, []);
            }
            chunksByDocument.get(chunk.fileHash).push(chunk);
        }
        const results = [];
        for (const [fileHash, documentChunks] of chunksByDocument) {
            const result = await this.saveDocumentWithChunks(fileHash, documentChunks);
            if (result) {
                results.push(result);
            }
        }
        return results;
    }
    async saveDocumentWithChunks(fileHash, chunks) {
        const firstChunk = chunks[0];
        let document = await this.prisma.document.findUnique({
            where: { content_hash: fileHash },
        });
        let createdChunks;
        let needSaveToVector = false;
        if (document) {
            console.log(`Document already exists: ${document.title}, checking chunks...`);
            const existingChunks = await this.prisma.documentChunk.findMany({
                where: { document_id: document.id },
                orderBy: { chunk_index: 'asc' },
            });
            const chunksWithEmbeddings = existingChunks.filter(c => c.embedding_id !== null);
            if (chunksWithEmbeddings.length === chunks.length) {
                console.log(`✅ All ${chunks.length} chunks already in Qdrant, skipping`);
                return {
                    document,
                    chunks: existingChunks,
                    originalChunks: chunks,
                };
            }
            console.log(`⚠️ Missing ${chunks.length - chunksWithEmbeddings.length} chunks in Qdrant, re-saving...`);
            createdChunks = existingChunks;
            needSaveToVector = true;
        }
        else {
            document = await this.prisma.document.create({
                data: {
                    source: 'upload',
                    title: firstChunk.fileName,
                    content_hash: fileHash,
                },
            });
            await this.prisma.documentChunk.createMany({
                data: chunks.map((chunk) => ({
                    document_id: document.id,
                    chunk_index: chunk.metadata.chunkIndex,
                    content: chunk.content,
                    token_count: this.countTokens(chunk.content),
                    embedding_id: null,
                    metadata: {
                        source: chunk.source,
                        fileName: chunk.fileName,
                        chunkHash: chunk.chunkHash,
                        size: chunk.metadata.size,
                        type: chunk.metadata.type,
                        lastModified: chunk.metadata.lastModified,
                        totalChunks: chunk.metadata.totalChunks,
                    },
                })),
            });
            createdChunks = await this.prisma.documentChunk.findMany({
                where: { document_id: document.id },
                orderBy: { chunk_index: 'asc' },
            });
            needSaveToVector = true;
        }
        if (needSaveToVector) {
            await this.saveToVectorDB(createdChunks, chunks, document.id);
        }
        console.log(`✅ Document ${document.title} processed with ${chunks.length} chunks`);
        return {
            document: document,
            chunks: createdChunks,
            originalChunks: chunks,
        };
    }
    async saveToVectorDB(pgChunks, originalChunks, documentId) {
        console.log(`🔍 Saving ${pgChunks.length} chunks to Qdrant...`);
        try {
            await this.ensureCollection();
            let savedCount = 0;
            for (let i = 0; i < pgChunks.length; i++) {
                const pgChunk = pgChunks[i];
                const originalChunk = originalChunks[i];
                try {
                    const embedding = await this.generateEmbedding(originalChunk.content);
                    await this.qdrant.upsert('documents', {
                        points: [
                            {
                                id: pgChunk.id,
                                vector: embedding,
                                payload: {
                                    document_id: documentId,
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
                    await this.prisma.documentChunk.update({
                        where: { id: pgChunk.id },
                        data: { embedding_id: pgChunk.id },
                    });
                    savedCount++;
                    if ((i + 1) % 10 === 0) {
                        console.log(`  ✓ Progress: ${i + 1}/${pgChunks.length} chunks`);
                    }
                }
                catch (error) {
                    console.error(`  ✗ Failed to save chunk ${pgChunk.id}:`, error.message);
                }
            }
            console.log(`✅ Saved ${savedCount}/${pgChunks.length} chunks to Qdrant`);
        }
        catch (error) {
            console.error('❌ Failed to save to Qdrant:', error);
            throw error;
        }
    }
    async ensureCollection() {
        try {
            const collections = await this.qdrant.getCollections();
            const exists = collections.collections.some(c => c.name === 'documents');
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
            console.error('Failed to create collection:', error);
            throw error;
        }
    }
    async generateEmbedding(text) {
        const maxRetries = 3;
        let lastError = null;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        model: this.embeddingModel,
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
                return data.embedding;
            }
            catch (error) {
                lastError = error;
                console.warn(`⚠️ Embedding attempt ${attempt} failed: ${error.message}`);
                if (attempt < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
                }
            }
        }
        throw new Error(`Failed to generate embedding after ${maxRetries} attempts: ${lastError?.message}`);
    }
    extractTags(content) {
        const tags = [];
        const words = content.toLowerCase().split(/\s+/);
        const tagRules = {
            programming: ['nestjs', 'nodejs', 'typescript', 'javascript', 'react', 'vue', 'angular'],
            database: ['database', 'postgresql', 'redis', 'mongodb', 'mysql', 'sql'],
            api: ['api', 'rest', 'graphql', 'http', 'endpoint'],
            devops: ['docker', 'kubernetes', 'ci/cd', 'deployment', 'aws'],
            frontend: ['react', 'vue', 'angular', 'html', 'css', 'ui', 'ux'],
            backend: ['backend', 'server', 'api', 'microservices'],
        };
        for (const [tag, keywords] of Object.entries(tagRules)) {
            if (words.some(w => keywords.includes(w))) {
                tags.push(tag);
            }
        }
        return tags;
    }
    countTokens(text) {
        return Math.ceil(text.length / 4);
    }
    async onModuleDestroy() {
        await this.prisma.$disconnect();
    }
};
exports.DocumentStorageService = DocumentStorageService;
exports.DocumentStorageService = DocumentStorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], DocumentStorageService);
//# sourceMappingURL=save_documents.service.js.map