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
exports.OllamaFetch = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const output_helper_1 = require("../../modules/agent/services/output_helper");
let OllamaFetch = class OllamaFetch {
    outputHelper;
    promptTemplate;
    constructor(outputHelper) {
        this.outputHelper = outputHelper;
        const promptPath = path.join(__dirname, '../../../common/utils/output_prompt.txt');
        if (fs.existsSync(promptPath)) {
            this.promptTemplate = fs.readFileSync(promptPath, 'utf-8');
        }
        else {
            console.warn('Файл output_prompt.txt не найден, использую шаблон по умолчанию');
            this.promptTemplate = `Используй в первую очередь данные из INTERNAL (RAG).\nЕсли информации недостаточно — дополни из WEB.\n\nINTERNAL:\n{{rag_results}}\n\nWEB:\n{{web_results}}\n\nВопрос:\n{{query}}`;
        }
    }
    async start(body) {
        const { query, useRag = true, dbDocs: incomingDbDocs, webResults: incomingWebResults, } = body;
        console.log('📨 OllamaFetch received query:', query);
        if (!useRag) {
            return await this.callOllamaWithRetry(query);
        }
        let ragResults = '';
        let webResults = '';
        if (incomingDbDocs &&
            Array.isArray(incomingDbDocs) &&
            incomingDbDocs.length > 0) {
            ragResults = this.formatDocuments(incomingDbDocs);
        }
        else {
            try {
                const parseResult = await this.outputHelper.parseDocuments();
                const dbDocs = parseResult.chunks || [];
                ragResults = this.formatDocuments(dbDocs);
            }
            catch (err) {
                console.error('Ошибка при получении RAG данных:', err.message);
                ragResults = 'Ошибка получения данных из RAG.';
            }
        }
        if (incomingWebResults && typeof incomingWebResults === 'string') {
            webResults = incomingWebResults;
        }
        else {
            try {
                const runResult = await this.outputHelper.run(body);
                webResults =
                    typeof runResult === 'string' ? runResult : JSON.stringify(runResult);
            }
            catch (err) {
                console.error('Ошибка при веб-поиске:', err.message);
                webResults = 'Ошибка получения веб-результатов.';
            }
        }
        const finalPrompt = this.promptTemplate
            .replace('{{rag_results}}', ragResults)
            .replace('{{web_results}}', webResults)
            .replace('{{query}}', query);
        return await this.callOllamaWithRetry(finalPrompt);
    }
    formatDocuments(docs) {
        if (!docs || docs.length === 0)
            return 'Нет данных из RAG.';
        return docs
            .map((doc) => {
            if (doc && typeof doc === 'object') {
                const typedDoc = doc;
                return (String(typedDoc.content ?? '') ||
                    String(typedDoc.text ?? '') ||
                    String(typedDoc.pageContent ?? '') ||
                    JSON.stringify(typedDoc));
            }
            return String(doc);
        })
            .join('\n');
    }
    async callOllamaWithRetry(userPrompt) {
        for (let i = 1; i <= 3; i++) {
            try {
                console.log(`🔄 Попытка ${i}/3`);
                return await this.callOllama(userPrompt);
            }
            catch (error) {
                console.error(`❌ Попытка ${i}失败了:`, error.message);
                if (i === 3)
                    throw error;
                await this.sleep(1000);
            }
        }
        throw new Error('Недостижимая ошибка');
    }
    async callOllama(userPrompt) {
        const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
        const model = process.env.OLLAMA_MODEL || 'bambucha/saiga-llama3:8b';
        const messages = [
            {
                role: 'system',
                content: 'Ты русскоязычный AI-ассистент.\n' +
                    'КРИТИЧЕСКОЕ ПРАВИЛО: ты ВСЕГДА отвечаешь ТОЛЬКО на русском языке.\n' +
                    'Запрещены любые другие языки (английский, португальский, испанский и т.д.).\n' +
                    'Даже если входные данные на другом языке — ответ только на русском.\n' +
                    'Это абсолютное правило, которое нельзя нарушать.',
            },
            {
                role: 'system',
                content: 'Используй предоставленные RAG и WEB данные как источники фактов.\n' +
                    'Приоритет: RAG > WEB > общие знания модели.\n' +
                    'Если данные конфликтуют — предпочитай RAG.\n' +
                    'Не выдумывай факты.',
            },
            {
                role: 'user',
                content: userPrompt,
            },
        ];
        const response = await fetch(`${ollamaUrl}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model,
                messages,
                stream: false,
                options: {
                    temperature: 0.2,
                    top_p: 0.9,
                    repeat_penalty: 1.2,
                },
            }),
        });
        const data = await response.json();
        return data.message?.content ?? data.response;
    }
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
};
exports.OllamaFetch = OllamaFetch;
exports.OllamaFetch = OllamaFetch = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [output_helper_1.OutputHelper])
], OllamaFetch);
//# sourceMappingURL=OllamaFetch.js.map