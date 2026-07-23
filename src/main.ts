import './common/interceptors/tracing'
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {createAdmin} from './modules/ingestion/initAdminAccount/createAdmin'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: true, // ← ВАЖНО: включает снимок зависимостей
    abortOnError: false,
  });

  // Включаем CORS для фронтенда
  app.enableCors({
    origin: true, // Разрешаем все origins для разработки
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    // credentials: true, // Убираем, так как fetch не использует credentials
  });

  try {
    await createAdmin();
    await app.listen(process.env.PORT ?? 3000);
  } catch (error) {
    console.error('Failed to start application:', error);
    process.exit(1);
  }

  console.log(
    `🚀 Application running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
  console.log(`🔍 Devtools available on: http://localhost:8000`);

  console.log(`Admin Account Is Created!!!`);

}
bootstrap();
