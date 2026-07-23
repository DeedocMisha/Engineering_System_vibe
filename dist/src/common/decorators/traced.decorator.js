"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Traced = Traced;
const api_1 = require("@opentelemetry/api");
function Traced(name) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        const tracerName = target.constructor.name;
        const spanName = name || `${tracerName}.${propertyKey}`;
        descriptor.value = async function (...args) {
            const tracer = api_1.trace.getTracer(tracerName);
            return await tracer.startActiveSpan(spanName, async (span) => {
                try {
                    span.setAttribute('method.name', propertyKey);
                    span.setAttribute('method.args_count', args.length);
                    const query = args.find((a) => typeof a === 'string' && a.length > 0);
                    if (query) {
                        span.setAttribute('query.length', query.length);
                    }
                    const userId = args.find((a) => a?.userId || a?.user_id);
                    if (userId) {
                        span.setAttribute('user.id', userId.userId || userId.user_id);
                    }
                    const result = await originalMethod.apply(this, args);
                    if (result && Array.isArray(result)) {
                        span.setAttribute('result.count', result.length);
                    }
                    span.setStatus({ code: api_1.SpanStatusCode.OK });
                    return result;
                }
                catch (error) {
                    span.setStatus({
                        code: api_1.SpanStatusCode.ERROR,
                        message: error.message,
                    });
                    span.recordException(error);
                    throw error;
                }
                finally {
                    span.end();
                }
            });
        };
        return descriptor;
    };
}
//# sourceMappingURL=traced.decorator.js.map