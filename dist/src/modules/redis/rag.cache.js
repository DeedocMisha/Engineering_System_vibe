"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RAGCache = void 0;
const client_js_1 = require("./client.js");
const crypto_1 = require("crypto");
class RAGCache {
    static TTL_MINUTES = 15;
    static async set(query, chunks, ttlMinutes = this.TTL_MINUTES) {
        const queryHash = (0, crypto_1.createHash)('sha256')
            .update(query)
            .digest('hex')
            .slice(0, 16);
        const key = `rag:${queryHash}`;
        const result = {
            chunks: chunks,
            timestamp: Date.now(),
            source: 'qdrant',
        };
        await client_js_1.redisClient.setEx(key, ttlMinutes * 60, JSON.stringify(result));
        console.log(`✅ RAG результат закэширован: ${key}`);
        return key;
    }
    static async get(query) {
        const queryHash = (0, crypto_1.createHash)('sha256')
            .update(query)
            .digest('hex')
            .slice(0, 16);
        const key = `rag:${queryHash}`;
        const data = await client_js_1.redisClient.get(key);
        if (!data)
            return null;
        const result = JSON.parse(data);
        return result.chunks;
    }
    static async invalidate(query) {
        const queryHash = (0, crypto_1.createHash)('sha256')
            .update(query)
            .digest('hex')
            .slice(0, 16);
        const key = `rag:${queryHash}`;
        await client_js_1.redisClient.del(key);
        console.log(`🗑️ Инвалидирован кэш: ${key}`);
    }
}
exports.RAGCache = RAGCache;
//# sourceMappingURL=rag.cache.js.map