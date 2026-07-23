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
exports.IngestionOrchestratorService = void 0;
const common_1 = require("@nestjs/common");
const save_documents_service_1 = require("../database/save_documents.service");
const save_documents_service_2 = require("../vector-store/services/save_documents.service");
let IngestionOrchestratorService = class IngestionOrchestratorService {
    pgStorage;
    vectorStore;
    constructor(pgStorage, vectorStore) {
        this.pgStorage = pgStorage;
        this.vectorStore = vectorStore;
    }
    async processChunks(chunks) {
        console.log(`🎯 Starting ingestion of ${chunks.length} chunks...`);
        await this.pgStorage.saveChunks(chunks);
        console.log(`✅ Saved ${chunks.length} chunks to PostgreSQL`);
        const chunksByDocument = new Map();
        for (const chunk of chunks) {
            const docId = chunk.fileName;
            if (!chunksByDocument.has(docId)) {
                chunksByDocument.set(docId, []);
            }
            chunksByDocument.get(docId).push(chunk);
        }
        console.log(`📊 Processing ${chunksByDocument.size} documents...`);
        for (const [documentId, originalChunks] of chunksByDocument) {
            const pgChunks = originalChunks.map(chunk => ({
                id: chunk.id,
                chunk_index: chunk.metadata.chunkIndex,
                content: chunk.content,
                document_id: documentId,
            }));
            console.log(`💾 Saving embeddings for document ${documentId} (${pgChunks.length} chunks)`);
            await this.vectorStore.saveChunks(pgChunks, originalChunks, documentId);
        }
        console.log(`✅ Ingestion completed! Total chunks: ${chunks.length}`);
        return {
            success: true,
            totalChunks: chunks.length,
            documentsProcessed: chunksByDocument.size,
        };
    }
};
exports.IngestionOrchestratorService = IngestionOrchestratorService;
exports.IngestionOrchestratorService = IngestionOrchestratorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [save_documents_service_1.DocumentStorageService,
        save_documents_service_2.VectorStoreService])
], IngestionOrchestratorService);
//# sourceMappingURL=ingestion-orchestrator.service.js.map