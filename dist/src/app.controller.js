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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const txt_parser_service_1 = require("./modules/ingestion/services/txt-parser.service");
const md_parser_service_1 = require("./modules/ingestion/services/md-parser.service");
const mdx_parser_service_1 = require("./modules/ingestion/services/mdx-parser.service");
const output_chunks_service_1 = require("./modules/ingestion/services/output_chunks.service");
const ingestion_orchestrator_service_1 = require("./modules/ingestion/ingestion-orchestrator.service");
const router_agent_1 = require("./modules/agent/services/router.agent");
const output_prompt_1 = require("./modules/agent/services/output_prompt");
const jwt_auth_guard_1 = require("./modules/auth/jwt-auth.guard");
const interfaces = __importStar(require("./common/utils/interfaces"));
const traced_decorator_1 = require("./common/decorators/traced.decorator");
let AppController = class AppController {
    txtParserService;
    mdParserService;
    mdxParserService;
    outputChunksService;
    orchestrator;
    agent;
    outputPrompt;
    constructor(txtParserService, mdParserService, mdxParserService, outputChunksService, orchestrator, agent, outputPrompt) {
        this.txtParserService = txtParserService;
        this.mdParserService = mdParserService;
        this.mdxParserService = mdxParserService;
        this.outputChunksService = outputChunksService;
        this.orchestrator = orchestrator;
        this.agent = agent;
        this.outputPrompt = outputPrompt;
    }
    path_to_upload = process.env.UPLOAD_PATH || '/app/uploads';
    async calc(body) {
        return this.outputPrompt.start(body);
    }
    test() {
        return 'Hello!';
    }
    async run(body) {
        return this.agent.execute({
            query: body.query,
            durationMs: body.durationMs || 60000,
            mode: body.mode || 'text',
        });
    }
    async parseDocuments() {
        const [txtDocs, mdDocs, mdxDocs] = await Promise.all([
            this.txtParserService.parseDirectory(this.path_to_upload),
            this.mdParserService.parseDirectory(this.path_to_upload),
            this.mdxParserService.parseDirectory(this.path_to_upload),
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
        const result = await this.orchestrator.processChunks(chunks);
        return {
            success: true,
            totalFiles: {
                txt: txtDocs.length,
                md: mdDocs.length,
                mdx: mdxDocs.length,
            },
            totalChunks: chunks.length,
            chunks: chunks,
            ingestionResult: result,
        };
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Post)('getData'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "calc", null);
__decorate([
    (0, common_1.Get)('Tets'),
    (0, traced_decorator_1.Traced)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "test", null);
__decorate([
    (0, common_1.Post)('run'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "run", null);
__decorate([
    (0, common_1.Get)('parser'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "parseDocuments", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [txt_parser_service_1.TxtParserService,
        md_parser_service_1.MdParserService,
        mdx_parser_service_1.MdxParserService,
        output_chunks_service_1.OutputChunksService,
        ingestion_orchestrator_service_1.IngestionOrchestratorService,
        router_agent_1.RouterAgent,
        output_prompt_1.OutputPrompt])
], AppController);
//# sourceMappingURL=app.controller.js.map