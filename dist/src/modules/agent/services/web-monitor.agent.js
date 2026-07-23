"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var WebMonitorAgent_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebMonitorAgent = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
let WebMonitorAgent = WebMonitorAgent_1 = class WebMonitorAgent {
    logger = new common_1.Logger(WebMonitorAgent_1.name);
    pollDelayMs = 1500;
    apiUrl = 'https://api.duckduckgo.com/';
    async runMonitoring(query, durationMs) {
        const start = Date.now();
        const results = [];
        while (Date.now() - start < durationMs) {
            try {
                const response = await axios_1.default.get(`${this.apiUrl}?q=${encodeURIComponent(query)}&format=json`);
                results.push(JSON.stringify(response.data));
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                this.logger.warn(`Не удалось получить данные мониторинга: ${message}`);
            }
            await this.sleep(this.pollDelayMs);
        }
        return results.join('\n\n');
    }
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
};
exports.WebMonitorAgent = WebMonitorAgent;
exports.WebMonitorAgent = WebMonitorAgent = WebMonitorAgent_1 = __decorate([
    (0, common_1.Injectable)()
], WebMonitorAgent);
//# sourceMappingURL=web-monitor.agent.js.map