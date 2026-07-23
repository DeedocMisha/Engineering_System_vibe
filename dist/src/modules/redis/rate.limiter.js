"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiter = void 0;
const client_js_1 = require("./client.js");
class RateLimiter {
    static async check(userId, action, maxRequests = 60, windowSeconds = 60) {
        const key = `rate:${userId}:${action}`;
        const current = await client_js_1.redisClient.incr(key);
        if (current === 1) {
            await client_js_1.redisClient.expire(key, windowSeconds);
        }
        const allowed = current <= maxRequests;
        if (!allowed) {
            console.warn(`⚠️ Rate limit exceeded for ${userId} (${action}): ${current}/${maxRequests}`);
        }
        return allowed;
    }
    static async getRemaining(userId, action, maxRequests = 60) {
        const key = `rate:${userId}:${action}`;
        const current = await client_js_1.redisClient.get(key);
        const count = current ? parseInt(current) : 0;
        return Math.max(0, maxRequests - count);
    }
    static async reset(userId, action) {
        const key = `rate:${userId}:${action}`;
        await client_js_1.redisClient.del(key);
    }
}
exports.RateLimiter = RateLimiter;
//# sourceMappingURL=rate.limiter.js.map