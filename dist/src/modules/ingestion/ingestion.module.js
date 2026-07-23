"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngestionModule = void 0;
const common_1 = require("@nestjs/common");
const txt_parser_service_1 = require("./services/txt-parser.service");
const md_parser_service_1 = require("./services/md-parser.service");
const mdx_parser_service_1 = require("./services/mdx-parser.service");
const image_parser_service_1 = require("./services/image-parser.service");
const output_chunks_service_1 = require("./services/output_chunks.service");
const save_documents_service_1 = require("../database/save_documents.service");
const ingestion_orchestrator_service_1 = require("./ingestion-orchestrator.service");
const save_documents_service_2 = require("../vector-store/services/save_documents.service");
let IngestionModule = class IngestionModule {
};
exports.IngestionModule = IngestionModule;
exports.IngestionModule = IngestionModule = __decorate([
    (0, common_1.Module)({
        providers: [
            txt_parser_service_1.TxtParserService,
            md_parser_service_1.MdParserService,
            mdx_parser_service_1.MdxParserService,
            image_parser_service_1.DocumentParserService,
            output_chunks_service_1.OutputChunksService,
            save_documents_service_1.DocumentStorageService,
            save_documents_service_2.VectorStoreService,
            ingestion_orchestrator_service_1.IngestionOrchestratorService,
        ],
        exports: [
            txt_parser_service_1.TxtParserService,
            md_parser_service_1.MdParserService,
            mdx_parser_service_1.MdxParserService,
            output_chunks_service_1.OutputChunksService,
            image_parser_service_1.DocumentParserService,
            save_documents_service_1.DocumentStorageService,
            ingestion_orchestrator_service_1.IngestionOrchestratorService,
        ],
    })
], IngestionModule);
//# sourceMappingURL=ingestion.module.js.map