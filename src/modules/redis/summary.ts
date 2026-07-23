import { redisClient } from './client.js';

// Класс для хранения саммари переписки или результата сессии.
// Используется, когда нужно быстро получить краткое описание без пересчёта.
export class SummaryMemory {
  private static readonly TTL_DAYS = 7; // Храним саммари 7 дней.

  static async set(
    sessionId: string,
    summary: string,
    ttlDays: number = this.TTL_DAYS,
  ): Promise<void> {
    const key = `summary:${sessionId}`;
    await redisClient.setEx(key, ttlDays * 86400, summary);
    console.log(`📝 Саммари сохранено для сессии ${sessionId}`);
  }

  static async get(sessionId: string): Promise<string | null> {
    const key = `summary:${sessionId}`;
    return await redisClient.get(key);
  }

  static async update(sessionId: string, newSummary: string): Promise<void> {
    const key = `summary:${sessionId}`;
    const ttl = await redisClient.ttl(key);
    if (ttl > 0) {
      // Если ключ ещё жив, обновляем содержание и сохраняем прежний TTL.
      await redisClient.setEx(key, ttl, newSummary);
    } else {
      // Если ключ устарел, просто создаём новый.
      await this.set(sessionId, newSummary);
    }
  }
}
