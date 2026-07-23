"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentEventBus = void 0;
const client_js_1 = require("./client.js");
class AgentEventBus {
    static CHANNELS = {
        EVENTS: 'agent:events',
        TASKS: 'agent:tasks',
        BROADCAST: 'agent:broadcast',
    };
    static async publishEvent(event) {
        await client_js_1.redisClient.publish(this.CHANNELS.EVENTS, JSON.stringify(event));
        console.log(`📡 Событие опубликовано: ${event.type} от ${event.agentId}`);
    }
    static async publishTask(task) {
        await client_js_1.redisClient.publish(this.CHANNELS.TASKS, JSON.stringify(task));
    }
    static async subscribeToEvents(callback) {
        const subscriber = client_js_1.redisClient.duplicate();
        await subscriber.connect();
        await subscriber.subscribe(this.CHANNELS.EVENTS, (message) => {
            try {
                const event = JSON.parse(message);
                callback(event);
            }
            catch (error) {
                console.error('Ошибка парсинга события:', error);
            }
        });
        console.log('👂 Подписка на события агентов установлена');
    }
}
exports.AgentEventBus = AgentEventBus;
//# sourceMappingURL=pubsub.js.map