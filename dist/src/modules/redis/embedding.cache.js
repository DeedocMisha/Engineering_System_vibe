"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmbeddingCache = void 0;
const client_js_1 = require("./client.js");
const crypto_1 = require("crypto");
class EmbeddingCache {
    static TTL_HOURS = 24;
    static async set(model, text, vector, ttlHours = this.TTL_HOURS) {
        const hash = (0, crypto_1.createHash)('sha256').update(text).digest('hex').slice(0, 16);
        const key = `emb:${model}:${hash}`;
        await client_js_1.redisClient.setEx(key, ttlHours * 3600, JSON.stringify(vector));
        console.log(`✅ Embedding сохранен: ${key}`);
        return key;
    }
    static async get(model, text) {
        const hash = (0, crypto_1.createHash)('sha256').update(text).digest('hex').slice(0, 16);
        const key = `emb:${model}:${hash}`;
        const data = await client_js_1.redisClient.get(key);
        return data ? JSON.parse(data) : null;
    }
    static async exists(model, text) {
        const hash = (0, crypto_1.createHash)('sha256').update(text).digest('hex').slice(0, 16);
        const key = `emb:${model}:${hash}`;
        return (await client_js_1.redisClient.exists(key)) === 1;
    }
}
exports.EmbeddingCache = EmbeddingCache;
//# sourceMappingURL=embedding.cache.js.map