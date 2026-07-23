"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentStateManager = void 0;
const client_js_1 = require("./client.js");
class AgentStateManager {
    static TTL_MINUTES = 30;
    static async set(runId, state, ttlMinutes = this.TTL_MINUTES) {
        const key = `agent:${runId}:state`;
        const existing = await this.get(runId);
        const newState = {
            step: state.step || existing?.step || 'init',
            iteration: state.iteration ?? (existing?.iteration || 0) + 1,
            collectedDocs: state.collectedDocs || existing?.collectedDocs || [],
            context: { ...existing?.context, ...state.context },
            startTime: existing?.startTime || Date.now(),
            lastUpdate: Date.now(),
        };
        await client_js_1.redisClient.setEx(key, ttlMinutes * 60, JSON.stringify(newState));
        console.log(`🤖 Состояние агента обновлено: ${runId} -> ${newState.step}`);
    }
    static async get(runId) {
        const key = `agent:${runId}:state`;
        const data = await client_js_1.redisClient.get(key);
        return data ? JSON.parse(data) : null;
    }
    static async delete(runId) {
        const key = `agent:${runId}:state`;
        await client_js_1.redisClient.del(key);
        console.log(`🗑️ Состояние агента удалено: ${runId}`);
    }
}
exports.AgentStateManager = AgentStateManager;
//# sourceMappingURL=agent.state.js.map