import { redisClient } from './client.js';
import { createHash } from 'crypto';

// Этот класс нужен для кеширования embedding-ов в Redis.
// Embedding — это числовой вектор, который представляет текст для поиска/понимания.
// В Redis мы храним их временно, чтобы не запрашивать модель каждый раз заново.
export class EmbeddingCache {
  private static readonly TTL_HOURS = 24; // Время жизни ключа в Redis: 24 часа.

  static async set(
    model: string,
    text: string,
    vector: number[],
    ttlHours: number = this.TTL_HOURS,
  ): Promise<string> {
    // Генерируем короткий уникальный идентификатор по тексту.
    // Это нужно, чтобы ключ был коротким и стабильно совпадал при повторных запросах.
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
    const key = `emb:${model}:${hash}`;

    // Сохраняем embedding в Redis как JSON, с TTL в секундах.
    await redisClient.setEx(key, ttlHours * 3600, JSON.stringify(vector));

    console.log(`✅ Embedding сохранен: ${key}`);
    return key;
  }

  static async get(model: string, text: string): Promise<number[] | null> {
    // Тот же ключ, что и при записи.
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
    const key = `emb:${model}:${hash}`;

    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  }

  static async exists(model: string, text: string): Promise<boolean> {
    // Проверяем, есть ли уже embedding для этого текста.
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
    const key = `emb:${model}:${hash}`;
    return (await redisClient.exists(key)) === 1;
  }
}
