// output_prompt.service.ts
import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { OutputHelper } from '../../modules/agent/services/output_helper';

interface OllamaRequest {
  query: string;
  dbDocs?: Array<{ content?: string; text?: string }>;
  webResults?: string;
  useRag?: boolean;
}

@Injectable()
export class OllamaFetch {
  private promptTemplate: string;

  constructor(private readonly outputHelper: OutputHelper) {
    const promptPath = path.join(
      __dirname,
      '../../../common/utils/output_prompt.txt',
    );
    if (fs.existsSync(promptPath)) {
      this.promptTemplate = fs.readFileSync(promptPath, 'utf-8');
    } else {
      console.warn(
        'Файл output_prompt.txt не найден, использую шаблон по умолчанию',
      );
      this.promptTemplate = `Используй в первую очередь данные из INTERNAL (RAG).\nЕсли информации недостаточно — дополни из WEB.\n\nINTERNAL:\n{{rag_results}}\n\nWEB:\n{{web_results}}\n\nВопрос:\n{{query}}`;
    }
  }

  async start(
    body: OllamaRequest & { durationMs?: number; mode?: 'text' | 'file' },
  ): Promise<string> {
    const {
      query,
      useRag = true,
      dbDocs: incomingDbDocs,
      webResults: incomingWebResults,
    } = body;
    console.log('📨 OllamaFetch received query:', query);

    if (!useRag) {
      // 🔥 ВЫЗЫВАЕМ С RETRY
      return await this.callOllamaWithRetry(query);
    }

    let ragResults = '';
    let webResults = '';

    if (
      incomingDbDocs &&
      Array.isArray(incomingDbDocs) &&
      incomingDbDocs.length > 0
    ) {
      ragResults = this.formatDocuments(incomingDbDocs);
    } else {
      try {
        const parseResult = await this.outputHelper.parseDocuments();
        const dbDocs = parseResult.chunks || [];
        ragResults = this.formatDocuments(dbDocs);
      } catch (err) {
        console.error('Ошибка при получении RAG данных:', err.message);
        ragResults = 'Ошибка получения данных из RAG.';
      }
    }

    if (incomingWebResults && typeof incomingWebResults === 'string') {
      webResults = incomingWebResults;
    } else {
      try {
        const runResult = await this.outputHelper.run(body);
        webResults =
          typeof runResult === 'string' ? runResult : JSON.stringify(runResult);
      } catch (err) {
        console.error('Ошибка при веб-поиске:', err.message);
        webResults = 'Ошибка получения веб-результатов.';
      }
    }

    const finalPrompt = this.promptTemplate
      .replace('{{rag_results}}', ragResults)
      .replace('{{web_results}}', webResults)
      .replace('{{query}}', query);

    // 🔥 ВЫЗЫВАЕМ С RETRY
    return await this.callOllamaWithRetry(finalPrompt);
  }

  private formatDocuments(docs: Array<unknown>): string {
    if (!docs || docs.length === 0) return 'Нет данных из RAG.';

    return docs
      .map((doc) => {
        if (doc && typeof doc === 'object') {
          const typedDoc = doc as { [key: string]: unknown };
          return (
            String(typedDoc.content ?? '') ||
            String(typedDoc.text ?? '') ||
            String(typedDoc.pageContent ?? '') ||
            JSON.stringify(typedDoc)
          );
        }

        return String(doc);
      })
      .join('\n');
  }

  // 🔥🔥🔥 МАКСИМАЛЬНО ПРОСТОЙ RETRY 🔥🔥🔥
  private async callOllamaWithRetry(userPrompt: string): Promise<any> {
    // 3 попытки
    for (let i = 1; i <= 3; i++) {
      try {
        console.log(`🔄 Попытка ${i}/3`);
        return await this.callOllama(userPrompt);
      } catch (error) {
        console.error(`❌ Попытка ${i}失败了:`, error.message);
        if (i === 3) throw error; // 3-я попытка - выбрасываем ошибку
        await this.sleep(1000); // Ждем 1 секунду перед следующей попыткой
      }
    }
    throw new Error('Недостижимая ошибка');
  }

  private async callOllama(userPrompt: string): Promise<any> {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    const model = process.env.OLLAMA_MODEL || 'bambucha/saiga-llama3:8b';

    const messages = [
      {
        role: 'system',
        content:
          'Ты русскоязычный AI-ассистент.\n' +
          'КРИТИЧЕСКОЕ ПРАВИЛО: ты ВСЕГДА отвечаешь ТОЛЬКО на русском языке.\n' +
          'Запрещены любые другие языки (английский, португальский, испанский и т.д.).\n' +
          'Даже если входные данные на другом языке — ответ только на русском.\n' +
          'Это абсолютное правило, которое нельзя нарушать.',
      },
      {
        role: 'system',
        content:
          'Используй предоставленные RAG и WEB данные как источники фактов.\n' +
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

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
