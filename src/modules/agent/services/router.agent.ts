import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as cheerio from 'cheerio';

export type RouterAgentMode = 'text' | 'file';

export type RouterAgentResult =
  | { type: 'text'; content: string }
  | { type: 'file'; path: string };

interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  content?: string;
}

@Injectable()
export class RouterAgent {
  private readonly logger = new Logger(RouterAgent.name);
  private readonly uploadPath = process.env.PATH_TO_UPLOADS ?? '/app/uploads';
  private readonly maxResultsPerCycle = 5;
  private readonly cycleDelayMs = 8000;
  private readonly pageDelayMs = 1000;
  private readonly fetchTimeoutMs = 10000;
  private readonly pageLoadTimeoutMs = 8000;
  private visitedUrls = new Set<string>();

  async execute(params: {
    query: string;
    durationMs: number;
    mode?: RouterAgentMode;
  }): Promise<RouterAgentResult> {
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

  private async deepSearchForDuration(
    query: string,
    durationMs: number,
  ): Promise<SearchResult[]> {
    const startTime = Date.now();
    const collectedResults: SearchResult[] = [];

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
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.warn(`⚠️ Ошибка в цикле поиска: ${message}`);
      }

      if (Date.now() - startTime + this.cycleDelayMs < durationMs) {
        await this.sleep(this.cycleDelayMs);
      } else {
        break;
      }
    }

    this.logger.log(`✅ Глубокий поиск завершён. Собрано ${collectedResults.length} страниц`);
    return collectedResults;
  }

  private async searchDuckDuckGoLite(query: string): Promise<SearchResult[]> {
    const url = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`;

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        signal: AbortSignal.timeout(this.fetchTimeoutMs),
      });

      const html = await response.text();
      const $ = cheerio.load(html);
      const results: SearchResult[] = [];

      $('a').each((_, el) => {
        const title = $(el).text().trim();
        const href = $(el).attr('href');

        if (!title || !href) return;
        if (href.startsWith('?') || href.startsWith('/html')) return;

        const realUrl = this.extractRealUrl(href);
        if (!realUrl.startsWith('http')) return;

        const snippet = $(el).closest('tr').next().text().trim();
        results.push({
          title,
          url: realUrl,
          snippet: this.normalizeSnippet(snippet),
        });
      });

      return results.slice(0, this.maxResultsPerCycle);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Ошибка поиска DDG: ${message}`);
      return [];
    }
  }

  private async fetchPageContent(url: string): Promise<string> {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
        },
        signal: AbortSignal.timeout(this.pageLoadTimeoutMs),
      });

      const html = await response.text();
      const $ = cheerio.load(html);
      $('script, style, nav, header, footer, aside, .ad, .advertisement, [class*="menu"], [class*="sidebar"]').remove();

      const pageTitle = $('title').text().trim() || $('h1').first().text().trim();
      const paragraphs: string[] = [];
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
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Не удалось загрузить ${url}: ${message}`);
      return '';
    }
  }

  private extractRealUrl(href: string): string {
    if (!href) return href;

    if (href.includes('uddg=')) {
      const match = href.match(/uddg=([^&]+)/);
      if (match) {
        try {
          return decodeURIComponent(match[1]);
        } catch {
          return href;
        }
      }
    }

    return href;
  }

  private buildDetailedReport(query: string, results: SearchResult[]): string {
    const lines: string[] = [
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
    const uniqueSources = new Set(
      results
        .map((result) => {
          try {
            return new URL(result.url).hostname;
          } catch {
            return result.url;
          }
        })
        .filter((host): host is string => Boolean(host)),
    );
    lines.push([...uniqueSources].join(' · '));

    return lines.join('\n');
  }

  private normalizeSnippet(snippet: string): string {
    return snippet.replace(/\s+/g, ' ').trim().slice(0, 200);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
