"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = void 0;
const redis_1 = require("redis");
exports.redisClient = (0, redis_1.createClient)({
    url: process.env.REDIS_URL || 'redis://redis:6379',
});
exports.redisClient.on('error', (err) => console.error('Redis Error:', err));
exports.redisClient.on('connect', () => console.log('✅ Connected to Redis'));
(async () => {
    try {
        await exports.redisClient.connect();
        console.log('✅ Redis client connected');
    }
    catch (err) {
        console.error('❌ Failed to connect to Redis:', err);
    }
})();
//# sourceMappingURL=client.js.map