import { redisClient } from './client.js';

export interface AgentState {
  step: 'init' | 'search' | 'process' | 'respond' | 'error';
  iteration: number;
  collectedDocs: string[];
  context?: Record<string, any>;
  startTime: number;
  lastUpdate: number;
}

// Этот класс хранит текущее состояние агента в Redis.
// Агенты могут быть долгоживущими и выполнять несколько шагов,
// поэтому хранение состояния позволяет продолжать с того же шага.
export class AgentStateManager {
  private static readonly TTL_MINUTES = 30;

  static async set(
    runId: string,
    state: Partial<AgentState>,
    ttlMinutes: number = this.TTL_MINUTES,
  ): Promise<void> {
    const key = `agent:${runId}:state`;

    // Сначала читаем уже существующее состояние, чтобы не потерять предыдущие данные.
    const existing = await this.get(runId);

    const newState: AgentState = {
      step: state.step || existing?.step || 'init',
      iteration: state.iteration ?? (existing?.iteration || 0) + 1,
      collectedDocs: state.collectedDocs || existing?.collectedDocs || [],
      context: { ...existing?.context, ...state.context },
      startTime: existing?.startTime || Date.now(),
      lastUpdate: Date.now(),
    };

    await redisClient.setEx(key, ttlMinutes * 60, JSON.stringify(newState));
    console.log(`🤖 Состояние агента обновлено: ${runId} -> ${newState.step}`);
  }

  static async get(runId: string): Promise<AgentState | null> {
    const key = `agent:${runId}:state`;
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  }

  static async delete(runId: string): Promise<void> {
    const key = `agent:${runId}:state`;
    await redisClient.del(key);
    console.log(`🗑️ Состояние агента удалено: ${runId}`);
  }
}
