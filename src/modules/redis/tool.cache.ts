import { redisClient } from './client.js';
import { createHash } from 'crypto';

// Этот класс кеширует результаты работы инструментов (tool'ов).
// Он позволяет быстро возвращать результат, если тот же инструмент с теми же параметрами уже вызывался.
export class ToolCache {
  private static readonly DEFAULT_TTL = 300; // 5 минут.

  static async set(
    toolName: string,
    params: Record<string, any>,
    result: any,
    ttlSeconds: number = this.DEFAULT_TTL,
  ): Promise<string> {
    // Хэшируем параметры, чтобы получить уникальный ключ для конкретного набора входных данных.
    const paramsHash = createHash('sha256')
      .update(JSON.stringify(params))
      .digest('hex')
      .slice(0, 16);

    const key = `tool:${toolName}:${paramsHash}`;
    const cacheData = {
      result,
      timestamp: Date.now(),
      params,
    };

    await redisClient.setEx(key, ttlSeconds, JSON.stringify(cacheData));
    console.log(`🔧 Результат тула закэширован: ${toolName}`);
    return key;
  }

  static async get(
    toolName: string,
    params: Record<string, any>,
  ): Promise<any | null> {
    const paramsHash = createHash('sha256')
      .update(JSON.stringify(params))
      .digest('hex')
      .slice(0, 16);

    const key = `tool:${toolName}:${paramsHash}`;
    const data = await redisClient.get(key);

    if (!data) return null;

    const cached = JSON.parse(data);
    return cached.result;
  }
}
