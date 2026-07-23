"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const app_controller_1 = require("./app.controller");
const ingestion_module_1 = require("./modules/ingestion/ingestion.module");
const retrieval_module_1 = require("./modules/retrieval/retrieval.module");
const auth_module_1 = require("./modules/auth/auth.module");
const router_agent_1 = require("./modules/agent/services/router.agent");
const web_monitor_agent_1 = require("./modules/agent/services/web-monitor.agent");
const output_prompt_1 = require("./modules/agent/services/output_prompt");
const output_helper_1 = require("./modules/agent/services/output_helper");
const OllamaFetch_1 = require("./common/utils/OllamaFetch");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            ingestion_module_1.IngestionModule,
            retrieval_module_1.RetrievalModule,
            auth_module_1.AuthModule,
            axios_1.HttpModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            web_monitor_agent_1.WebMonitorAgent,
            router_agent_1.RouterAgent,
            output_prompt_1.OutputPrompt,
            output_helper_1.OutputHelper,
            OllamaFetch_1.OllamaFetch,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map