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
exports.OutputHelper = void 0;
const common_1 = require("@nestjs/common");
const ingestion_orchestrator_service_1 = require("../../ingestion/ingestion-orchestrator.service");
const md_parser_service_1 = require("../../ingestion/services/md-parser.service");
const mdx_parser_service_1 = require("../../ingestion/services/mdx-parser.service");
const output_chunks_service_1 = require("../../ingestion/services/output_chunks.service");
const txt_parser_service_1 = require("../../ingestion/services/txt-parser.service");
const router_agent_1 = require("./router.agent");
let OutputHelper = class OutputHelper {
    txtParserService;
    mdParserService;
    mdxParserService;
    outputChunksService;
    orchestrator;
    agent;
    constructor(txtParserService, mdParserService, mdxParserService, outputChunksService, orchestrator, agent) {
        this.txtParserService = txtParserService;
        this.mdParserService = mdParserService;
        this.mdxParserService = mdxParserService;
        this.outputChunksService = outputChunksService;
        this.orchestrator = orchestrator;
        this.agent = agent;
    }
    pathToUpload = process.env.UPLOAD_PATH ?? '/app/uploads';
    async run(body) {
        return this.agent.execute({
            query: body.query,
            durationMs: body.durationMs ?? 60000,
            mode: body.mode ?? 'text',
        });
    }
    async parseDocuments() {
        const [txtDocs, mdDocs, mdxDocs] = await Promise.all([
            this.txtParserService.parseDirectory(this.pathToUpload),
            this.mdParserService.parseDirectory(this.pathToUpload),
            this.mdxParserService.parseDirectory(this.pathToUpload),
        ]);
        const normalizeToOutputFormat = (doc) => ({
            fileName: doc.fileName,
            path: doc.path,
            content: doc.content,
            chunks: [],
            metadata: {
                size: Number(doc.metadata?.size ?? 0),
                type: String(doc.metadata?.type ?? ''),
                lastModified: doc.metadata?.lastModified instanceof Date
                    ? doc.metadata.lastModified
                    : new Date(),
                totalChunks: 0,
            },
        });
        const normalizedTxtDocs = txtDocs.map(normalizeToOutputFormat);
        const normalizedMdDocs = mdDocs.map(normalizeToOutputFormat);
        const normalizedMdxDocs = mdxDocs.map(normalizeToOutputFormat);
        const allDocs = [
            normalizedTxtDocs,
            normalizedMdDocs,
            normalizedMdxDocs,
        ];
        const chunks = await this.outputChunksService.createChunks(allDocs);
        const ingestionResult = await this.orchestrator.processChunks(chunks);
        return {
            success: true,
            totalFiles: {
                txt: txtDocs.length,
                md: mdDocs.length,
                mdx: mdxDocs.length,
            },
            totalChunks: chunks.length,
            chunks,
            ingestionResult,
        };
    }
};
exports.OutputHelper = OutputHelper;
exports.OutputHelper = OutputHelper = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [txt_parser_service_1.TxtParserService,
        md_parser_service_1.MdParserService,
        mdx_parser_service_1.MdxParserService,
        output_chunks_service_1.OutputChunksService,
        ingestion_orchestrator_service_1.IngestionOrchestratorService,
        router_agent_1.RouterAgent])
], OutputHelper);
//# sourceMappingURL=output_helper.js.map