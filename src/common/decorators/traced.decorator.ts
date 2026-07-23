import { trace, SpanStatusCode } from '@opentelemetry/api';
export function Traced(name?: string) {
  // ВОЗВРАТ: Эта функция возвращает другую функцию - сам декоратор
  return function (
    // TARGET: TypeScript сам передает сюда класс (MyClass.prototype)
    target: any,
    // PROPERTYKEY: TypeScript сам передает сюда имя метода (например 'retrieve')
    propertyKey: string,
    // DESCRIPTOR: TypeScript сам создает и передает объект с метаданными метода
    descriptor: PropertyDescriptor,
  ) {
    // ORIGINALMETHOD: Достаем из descriptor.value оригинальный метод, который был до декоратора
    const originalMethod = descriptor.value;

    // TRACERNAME: Берем имя класса из target.constructor.name (например 'RetrievalService')
    const tracerName = target.constructor.name;

    // SPANNAME: Формируем имя для спана (или берем кастомное из параметра name)
    const spanName = name || `${tracerName}.${propertyKey}`;

    // ПЕРЕОПРЕДЕЛЕНИЕ: Заменяем оригинальный метод на новый с трассировкой
    descriptor.value = async function (...args: any[]) {
      // TRACER: Получаем глобальный трейсер, который был настроен в instrumentation.ts
      const tracer = trace.getTracer(tracerName);

      // STARTSPAN: Запускаем новый спан и выполняем внутри него логику
      return await tracer.startActiveSpan(spanName, async (span) => {
        try {
          // SETATTR1: Записываем в спан имя метода (например 'retrieve')
          span.setAttribute('method.name', propertyKey);
          // SETATTR2: Записываем в спан количество аргументов функции
          span.setAttribute('method.args_count', args.length);

          // FINDQUERY: Ищем среди аргументов строку (это вероятно поисковый запрос)
          const query = args.find((a) => typeof a === 'string' && a.length > 0);
          if (query) {
            // LOGQUERY: Если нашли строку - записываем её длину в спан
            span.setAttribute('query.length', query.length);
          }

          // FINDUSER: Ищем среди аргументов объект с полями userId или user_id
          const userId = args.find((a) => a?.userId || a?.user_id);
          if (userId) {
            // LOGUSER: Если нашли - записываем id пользователя в спан
            span.setAttribute('user.id', userId.userId || userId.user_id);
          }

          // EXECUTE: Выполняем оригинальный метод с сохранением контекста this
          const result = await originalMethod.apply(this, args);

          // CHECKRESULT: Проверяем является ли результат массивом
          if (result && Array.isArray(result)) {
            // LOGRESULT: Если массив - записываем количество элементов в спан
            span.setAttribute('result.count', result.length);
          }

          // OKSTATUS: Устанавливаем статус спана как "успешно"
          span.setStatus({ code: SpanStatusCode.OK });
          // RETURNOK: Возвращаем результат оригинального метода
          return result;
        } catch (error: any) {
          // ERRORSTATUS: При ошибке устанавливаем статус спана "ошибка"
          span.setStatus({
            code: SpanStatusCode.ERROR,
            message: error.message,
          });
          // RECORDERROR: Записываем исключение в спан для отладки
          span.recordException(error);
          // THROW: Пробрасываем ошибку дальше
          throw error;
        } finally {
          // ENDSPAN: ВСЕГДА закрываем спан (и при успехе, и при ошибке)
          span.end();
        }
      });
    };

    // RETURNDESC: Возвращаем измененный descriptor (TypeScript этого ждет)
    return descriptor;
  };
}
