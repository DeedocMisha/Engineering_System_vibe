"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolCache = void 0;
const client_js_1 = require("./client.js");
const crypto_1 = require("crypto");
class ToolCache {
    static DEFAULT_TTL = 300;
    static async set(toolName, params, result, ttlSeconds = this.DEFAULT_TTL) {
        const paramsHash = (0, crypto_1.createHash)('sha256')
            .update(JSON.stringify(params))
            .digest('hex')
            .slice(0, 16);
        const key = `tool:${toolName}:${paramsHash}`;
        const cacheData = {
            result,
            timestamp: Date.now(),
            params,
        };
        await client_js_1.redisClient.setEx(key, ttlSeconds, JSON.stringify(cacheData));
        console.log(`🔧 Результат тула закэширован: ${toolName}`);
        return key;
    }
    static async get(toolName, params) {
        const paramsHash = (0, crypto_1.createHash)('sha256')
            .update(JSON.stringify(params))
            .digest('hex')
            .slice(0, 16);
        const key = `tool:${toolName}:${paramsHash}`;
        const data = await client_js_1.redisClient.get(key);
        if (!data)
            return null;
        const cached = JSON.parse(data);
        return cached.result;
    }
}
exports.ToolCache = ToolCache;
//# sourceMappingURL=tool.cache.js.map