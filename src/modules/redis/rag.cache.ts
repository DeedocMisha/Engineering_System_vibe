import { redisClient } from './client.js';
import { createHash } from 'crypto';

// Описание структуры, которую мы кладём в кеш RAG.
// Это результат поиска по документам, который потом снова может быть быстро использован.
interface RAGResult {
  chunks: string[];
  timestamp: number;
  source: string;
}

export class RAGCache {
  private static readonly TTL_MINUTES = 15; // Время жизни RAG-кеша: 15 минут.

  static async set(
    query: string,
    chunks: string[],
    ttlMinutes: number = this.TTL_MINUTES,
  ): Promise<string> {
    // Хэшируем вопрос, чтобы ключ в Redis был короткий и стабильный.
    const queryHash = createHash('sha256')
      .update(query)
      .digest('hex')
      .slice(0, 16);
    const key = `rag:${queryHash}`;

    const result: RAGResult = {
      chunks: chunks,
      timestamp: Date.now(),
      source: 'qdrant',
    };

    // Кешируем результат поиска в Redis на 15 минут.
    await redisClient.setEx(key, ttlMinutes * 60, JSON.stringify(result));
    console.log(`✅ RAG результат закэширован: ${key}`);
    return key;
  }

  static async get(query: string): Promise<string[] | null> {
    const queryHash = createHash('sha256')
      .update(query)
      .digest('hex')
      .slice(0, 16);
    const key = `rag:${queryHash}`;

    const data = await redisClient.get(key);
    if (!data) return null;

    const result: RAGResult = JSON.parse(data);
    return result.chunks;
  }

  static async invalidate(query: string): Promise<void> {
    // Удаляем устаревший кеш, если нужно сбросить результат.
    const queryHash = createHash('sha256')
      .update(query)
      .digest('hex')
      .slice(0, 16);
    const key = `rag:${queryHash}`;
    await redisClient.del(key);
    console.log(`🗑️ Инвалидирован кэш: ${key}`);
  }
}
