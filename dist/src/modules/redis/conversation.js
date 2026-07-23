"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationMemory = void 0;
const client_js_1 = require("./client.js");
class ConversationMemory {
    static MAX_MESSAGES = 50;
    static TTL_SECONDS = 86400;
    static async addMessage(userId, sessionId, role, content) {
        const key = `conv:${userId}:${sessionId}`;
        const message = {
            role,
            content,
            timestamp: new Date().toISOString(),
        };
        await client_js_1.redisClient.rPush(key, JSON.stringify(message));
        await client_js_1.redisClient.lTrim(key, -this.MAX_MESSAGES, -1);
        await client_js_1.redisClient.expire(key, this.TTL_SECONDS);
        console.log(`💬 Сообщение добавлено в диалог ${sessionId}`);
    }
    static async getLastMessages(userId, sessionId, limit = 10) {
        const key = `conv:${userId}:${sessionId}`;
        const messages = await client_js_1.redisClient.lRange(key, -limit, -1);
        return messages.map((m) => JSON.parse(m));
    }
    static async getAllMessages(userId, sessionId) {
        const key = `conv:${userId}:${sessionId}`;
        const messages = await client_js_1.redisClient.lRange(key, 0, -1);
        return messages.map((m) => JSON.parse(m));
    }
    static async getConversationLength(userId, sessionId) {
        const key = `conv:${userId}:${sessionId}`;
        return await client_js_1.redisClient.lLen(key);
    }
    static async clearConversation(userId, sessionId) {
        const key = `conv:${userId}:${sessionId}`;
        await client_js_1.redisClient.del(key);
        console.log(`🗑️ Диалог очищен: ${sessionId}`);
    }
}
exports.ConversationMemory = ConversationMemory;
//# sourceMappingURL=conversation.js.map