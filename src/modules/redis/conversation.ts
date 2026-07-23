import { redisClient } from './client.js';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  tokens?: number;
}

// Этот класс хранит историю переписки пользователя в Redis.
// Он сохраняет список сообщений в виде Redis-листа, чтобы можно было быстро доставать последние реплики.
export class ConversationMemory {
  private static readonly MAX_MESSAGES = 50; // Храним не больше 50 последних сообщений.
  private static readonly TTL_SECONDS = 86400; // Живёт 24 часа.

  static async addMessage(
    userId: string,
    sessionId: string,
    role: Message['role'],
    content: string,
  ): Promise<void> {
    const key = `conv:${userId}:${sessionId}`;

    const message: Message = {
      role,
      content,
      timestamp: new Date().toISOString(),
    };

    // Добавляем новое сообщение в конец списка.
    await redisClient.rPush(key, JSON.stringify(message));

    // Обрезаем список, чтобы хранить только последние MAX_MESSAGES элементов.
    await redisClient.lTrim(key, -this.MAX_MESSAGES, -1);

    // Продлеваем время жизни ключа на 24 часа.
    await redisClient.expire(key, this.TTL_SECONDS);

    console.log(`💬 Сообщение добавлено в диалог ${sessionId}`);
  }

  static async getLastMessages(
    userId: string,
    sessionId: string,
    limit: number = 10,
  ): Promise<Message[]> {
    const key = `conv:${userId}:${sessionId}`;
    const messages = await redisClient.lRange(key, -limit, -1);
    return messages.map((m) => JSON.parse(m));
  }

  static async getAllMessages(
    userId: string,
    sessionId: string,
  ): Promise<Message[]> {
    const key = `conv:${userId}:${sessionId}`;
    const messages = await redisClient.lRange(key, 0, -1);
    return messages.map((m) => JSON.parse(m));
  }

  static async getConversationLength(
    userId: string,
    sessionId: string,
  ): Promise<number> {
    const key = `conv:${userId}:${sessionId}`;
    return await redisClient.lLen(key);
  }

  static async clearConversation(
    userId: string,
    sessionId: string,
  ): Promise<void> {
    const key = `conv:${userId}:${sessionId}`;
    await redisClient.del(key);
    console.log(`🗑️ Диалог очищен: ${sessionId}`);
  }
}
