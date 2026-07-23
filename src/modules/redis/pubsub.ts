import { redisClient } from './client.js';

export interface AgentEvent {
  type: 'task_started' | 'task_completed' | 'task_failed' | 'message';
  agentId: string;
  taskId?: string;
  data?: any;
  timestamp: number;
}

// Этот класс реализует простой шину событий на Redis.
// Он позволяет публиковать события от агентов и подписываться на них.
export class AgentEventBus {
  private static readonly CHANNELS = {
    EVENTS: 'agent:events',
    TASKS: 'agent:tasks',
    BROADCAST: 'agent:broadcast',
  };

  static async publishEvent(event: AgentEvent): Promise<void> {
    // Отправляем событие в канал EVENTS.
    await redisClient.publish(this.CHANNELS.EVENTS, JSON.stringify(event));
    console.log(`📡 Событие опубликовано: ${event.type} от ${event.agentId}`);
  }

  static async publishTask(task: any): Promise<void> {
    // Отправляем задачу в канал TASKS (может быть использовано для распределения работы).
    await redisClient.publish(this.CHANNELS.TASKS, JSON.stringify(task));
  }

  static async subscribeToEvents(
    callback: (event: AgentEvent) => void,
  ): Promise<void> {
    // Для подписки создаём отдельное соединение.
    const subscriber = redisClient.duplicate();
    await subscriber.connect();

    await subscriber.subscribe(this.CHANNELS.EVENTS, (message) => {
      try {
        const event = JSON.parse(message) as AgentEvent;
        callback(event);
      } catch (error) {
        console.error('Ошибка парсинга события:', error);
      }
    });

    console.log('👂 Подписка на события агентов установлена');
  }
}
