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
var RouterAgent_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouterAgent = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
const cheerio = __importStar(require("cheerio"));
let RouterAgent = RouterAgent_1 = class RouterAgent {
    logger = new common_1.Logger(RouterAgent_1.name);
    uploadPath = process.env.PATH_TO_UPLOADS ?? '/app/uploads';
    maxResultsPerCycle = 5;
    cycleDelayMs = 8000;
    pageDelayMs = 1000;
    fetchTimeoutMs = 10000;
    pageLoadTimeoutMs = 8000;
    visitedUrls = new Set();
    async execute(params) {
        const { query, durationMs, mode = 'text' } = params;
        this.logger.log(`🔍 Начинаем глубокий поиск: "${query}" (${durationMs}ms)`);
        this.visitedUrls.clear();
        const collectedData = await this.deepSearchForDuration(query, durationMs);
        const finalReport = this.buildDetailedReport(query, collectedData);
        if (mode === 'file') {
            const fileName = `deep-search-${Date.now()}.txt`;
            const filePath = path.join(this.uploadPath, fileName);
            await fs.writeFile(filePath, finalReport, 'utf-8');
            return { type: 'file', path: filePath };
        }
        return { type: 'text', content: finalReport };
    }
    async deepSearchForDuration(query, durationMs) {
        const startTime = Date.now();
        const collectedResults = [];
        while (Date.now() - startTime < durationMs) {
            try {
                const remaining = Math.max(0, Math.round((durationMs - (Date.now() - startTime)) / 1000));
                this.logger.log(`⏳ Поиск... осталось ${remaining} сек`);
                const searchResults = await this.searchDuckDuckGoLite(query);
                for (const result of searchResults) {
                    if (this.visitedUrls.has(result.url)) {
                        continue;
                    }
                    this.visitedUrls.add(result.url);
                    this.logger.log(`📖 Загружаем: ${result.url}`);
                    const content = await this.fetchPageContent(result.url);
                    if (content) {
                        collectedResults.push({ ...result, content });
                    }
                    await this.sleep(this.pageDelayMs);
                    if (Date.now() - startTime >= durationMs) {
                        break;
                    }
                }
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                this.logger.warn(`⚠️ Ошибка в цикле поиска: ${message}`);
            }
            if (Date.now() - startTime + this.cycleDelayMs < durationMs) {
                await this.sleep(this.cycleDelayMs);
            }
            else {
                break;
            }
        }
        this.logger.log(`✅ Глубокий поиск завершён. Собрано ${collectedResults.length} страниц`);
        return collectedResults;
    }
    async searchDuckDuckGoLite(query) {
        const url = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`;
        try {
            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                },
                signal: AbortSignal.timeout(this.fetchTimeoutMs),
            });
            const html = await response.text();
            const $ = cheerio.load(html);
            const results = [];
            $('a').each((_, el) => {
                const title = $(el).text().trim();
                const href = $(el).attr('href');
                if (!title || !href)
                    return;
                if (href.startsWith('?') || href.startsWith('/html'))
                    return;
                const realUrl = this.extractRealUrl(href);
                if (!realUrl.startsWith('http'))
                    return;
                const snippet = $(el).closest('tr').next().text().trim();
                results.push({
                    title,
                    url: realUrl,
                    snippet: this.normalizeSnippet(snippet),
                });
            });
            return results.slice(0, this.maxResultsPerCycle);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Ошибка поиска DDG: ${message}`);
            return [];
        }
    }
    async fetchPageContent(url) {
        try {
            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                    'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
                },
                signal: AbortSignal.timeout(this.pageLoadTimeoutMs),
            });
            const html = await response.text();
            const $ = cheerio.load(html);
            $('script, style, nav, header, footer, aside, .ad, .advertisement, [class*="menu"], [class*="sidebar"]').remove();
            const pageTitle = $('title').text().trim() || $('h1').first().text().trim();
            const paragraphs = [];
            const mainContent = $('article, main, [class*="content"], [class*="article"], [class*="post"], #content, .post-content').first();
            const container = mainContent.length ? mainContent : $('body');
            container.find('p, h2, h3, li').each((_, el) => {
                const text = $(el).text().trim();
                if (text.length > 40 && !text.includes('cookie') && !text.includes('JavaScript')) {
                    paragraphs.push(text);
                }
            });
            if (paragraphs.length === 0) {
                $('p').each((_, el) => {
                    const text = $(el).text().trim();
                    if (text.length > 60) {
                        paragraphs.push(text);
                    }
                });
            }
            const content = paragraphs.slice(0, 8).join('\n\n');
            if (content.length > 0) {
                return `📄 ${pageTitle}\n\n${content.substring(0, 1500)}${content.length > 1500 ? '...' : ''}`;
            }
            return `📄 ${pageTitle}\n(Текст не найден или страница требует JavaScript)`;
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Не удалось загрузить ${url}: ${message}`);
            return '';
        }
    }
    extractRealUrl(href) {
        if (!href)
            return href;
        if (href.includes('uddg=')) {
            const match = href.match(/uddg=([^&]+)/);
            if (match) {
                try {
                    return decodeURIComponent(match[1]);
                }
                catch {
                    return href;
                }
            }
        }
        return href;
    }
    buildDetailedReport(query, results) {
        const lines = [
            `🔍 Результаты глубокого поиска: "${query}"`,
            `📊 Найдено и загружено страниц: ${results.length}`,
            '',
        ];
        if (results.length === 0) {
            lines.push('❌ Ничего не найдено.');
            return lines.join('\n');
        }
        for (let index = 0; index < results.length; index += 1) {
            const result = results[index];
            lines.push(`─── ${index + 1}. ${result.title} ───`);
            lines.push(`🔗 ${result.url}`);
            lines.push(result.content ? `\n${result.content}` : `\n📝 ${result.snippet}`);
            lines.push('');
        }
        lines.push('─── 📚 Источники ───');
        const uniqueSources = new Set(results
            .map((result) => {
            try {
                return new URL(result.url).hostname;
            }
            catch {
                return result.url;
            }
        })
            .filter((host) => Boolean(host)));
        lines.push([...uniqueSources].join(' · '));
        return lines.join('\n');
    }
    normalizeSnippet(snippet) {
        return snippet.replace(/\s+/g, ' ').trim().slice(0, 200);
    }
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
};
exports.RouterAgent = RouterAgent;
exports.RouterAgent = RouterAgent = RouterAgent_1 = __decorate([
    (0, common_1.Injectable)()
], RouterAgent);
//# sourceMappingURL=router.agent.js.map