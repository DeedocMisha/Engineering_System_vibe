import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WebMonitorAgent {
  private readonly logger = new Logger(WebMonitorAgent.name);
  private readonly pollDelayMs = 1500;
  private readonly apiUrl = 'https://api.duckduckgo.com/';

  async runMonitoring(query: string, durationMs: number): Promise<string> {
    const start = Date.now();
    const results: string[] = [];

    while (Date.now() - start < durationMs) {
      try {
        const response = await axios.get(`${this.apiUrl}?q=${encodeURIComponent(query)}&format=json`);
        results.push(JSON.stringify(response.data));
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.warn(`Не удалось получить данные мониторинга: ${message}`);
      }

      await this.sleep(this.pollDelayMs);
    }

    return results.join('\n\n');
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
