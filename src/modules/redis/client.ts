import { createClient } from 'redis';

export const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://redis:6379',
});

// Ловим ошибки соединения и выводим их в консоль.
redisClient.on('error', (err) => console.error('Redis Error:', err));
// Подтверждаем успешное подключение.
redisClient.on('connect', () => console.log('✅ Connected to Redis'));
// Подключаемся к Redis сразу при импорте модуля.
// Это асинхронная операция, поэтому используем IIFE.
(async () => {
  try {
    await redisClient.connect();
    console.log('✅ Redis client connected');
  } catch (err) {
    console.error('❌ Failed to connect to Redis:', err);
  }
})();
