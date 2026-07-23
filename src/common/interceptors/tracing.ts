// src/common/interceptors/tracing.ts
import { NodeSDK } from '@opentelemetry/sdk-node';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { NestInstrumentation } from '@opentelemetry/instrumentation-nestjs-core';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions';

// Важно: используем имя сервиса из переменных окружения
const serviceName = process.env.OTEL_SERVICE_NAME || 'engineering-system';

// Экспортер должен отправлять на Jaeger (по имени сервиса в Docker сети)
const exporter = new OTLPTraceExporter({
  url:
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://jaeger:4318/v1/traces',
  headers: {},
});

const sdk = new NodeSDK({
  // Ресурс описывает КТО генерирует трейсы (какой сервис, версия, окружение)
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: serviceName,
    'service.version': '1.0.0',
    'deployment.environment': process.env.NODE_ENV || 'development',
  }),

  // Определяет КУДА отправлять собранные трейсы
  traceExporter: exporter, // OTLPTraceExporter отправляет на http://jaeger:4318/v1/traces

  // === 3. INSTRUMENTATIONS (ИНСТРУМЕНТАЦИИ / ЧТО ТРАССИРОВАТЬ) ===
  // Список библиотек, которые будут автоматически создавать спаны
  instrumentations: [
    // 3.1 HTTP INSTRUMENTATION (HTTP ЗАПРОСЫ)
    // Трассирует входящие и исходящие HTTP запросы
    new HttpInstrumentation({
      // ignoreIncomingRequestHook - фильтр для входящих запросов
      ignoreIncomingRequestHook: (request) => {
        // Список путей, которые НЕ НУЖНО трассировать
        const ignoredPaths = ['/health', '/metrics'];

        // Возвращаем true для путей, которые нужно ИГНОРИРОВАТЬ
        // /health и /metrics не будут создавать спаны (чтобы не засорять)
        return ignoredPaths.includes(request.url || '');
      },
    }),

    // Трассирует все middleware, роуты и обработчики Express
    // NestJS использует Express под капотом, поэтому это важно
    new ExpressInstrumentation(),

    // Специфичная для NestJS трассировка:
    // - Контроллеры и их методы
    // - Провайдеры и сервисы
    // - Декораторы (@Get, @Post и т.д.)
    new NestInstrumentation(),
  ],
});

sdk.start();
console.log('✅ OpenTelemetry tracing started');
console.log(`   Exporter: ${exporter['_url']}`);
console.log(`   Service: ${serviceName}`);
