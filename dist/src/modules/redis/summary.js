"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SummaryMemory = void 0;
const client_js_1 = require("./client.js");
class SummaryMemory {
    static TTL_DAYS = 7;
    static async set(sessionId, summary, ttlDays = this.TTL_DAYS) {
        const key = `summary:${sessionId}`;
        await client_js_1.redisClient.setEx(key, ttlDays * 86400, summary);
        console.log(`📝 Саммари сохранено для сессии ${sessionId}`);
    }
    static async get(sessionId) {
        const key = `summary:${sessionId}`;
        return await client_js_1.redisClient.get(key);
    }
    static async update(sessionId, newSummary) {
        const key = `summary:${sessionId}`;
        const ttl = await client_js_1.redisClient.ttl(key);
        if (ttl > 0) {
            await client_js_1.redisClient.setEx(key, ttl, newSummary);
        }
        else {
            await this.set(sessionId, newSummary);
        }
    }
}
exports.SummaryMemory = SummaryMemory;
//# sourceMappingURL=summary.js.map