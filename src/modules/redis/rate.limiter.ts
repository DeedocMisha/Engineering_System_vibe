import { redisClient } from './client.js';

// Простой ограничитель скорости запросов: сколько раз пользователь может сделать действие за окно времени.
export class RateLimiter {
  static async check(
    userId: string,
    action: string,
    maxRequests: number = 60,
    windowSeconds: number = 60,
  ): Promise<boolean> {
    const key = `rate:${userId}:${action}`;

    // Увеличиваем счётчик.
    const current = await redisClient.incr(key);

    // Если это первый запрос, ставим время жизни ключа.
    if (current === 1) {
      await redisClient.expire(key, windowSeconds);
    }

    const allowed = current <= maxRequests;

    if (!allowed) {
      console.warn(
        `⚠️ Rate limit exceeded for ${userId} (${action}): ${current}/${maxRequests}`,
      );
    }

    return allowed;
  }

  static async getRemaining(
    userId: string,
    action: string,
    maxRequests: number = 60,
  ): Promise<number> {
    const key = `rate:${userId}:${action}`;
    const current = await redisClient.get(key);
    const count = current ? parseInt(current) : 0;
    return Math.max(0, maxRequests - count);
  }

  static async reset(userId: string, action: string): Promise<void> {
    const key = `rate:${userId}:${action}`;
    await redisClient.del(key);
  }
}
