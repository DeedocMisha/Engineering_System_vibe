"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sdk_node_1 = require("@opentelemetry/sdk-node");
const instrumentation_express_1 = require("@opentelemetry/instrumentation-express");
const instrumentation_http_1 = require("@opentelemetry/instrumentation-http");
const instrumentation_nestjs_core_1 = require("@opentelemetry/instrumentation-nestjs-core");
const exporter_trace_otlp_http_1 = require("@opentelemetry/exporter-trace-otlp-http");
const resources_1 = require("@opentelemetry/resources");
const semantic_conventions_1 = require("@opentelemetry/semantic-conventions");
const serviceName = process.env.OTEL_SERVICE_NAME || 'engineering-system';
const exporter = new exporter_trace_otlp_http_1.OTLPTraceExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://jaeger:4318/v1/traces',
    headers: {},
});
const sdk = new sdk_node_1.NodeSDK({
    resource: (0, resources_1.resourceFromAttributes)({
        [semantic_conventions_1.ATTR_SERVICE_NAME]: serviceName,
        'service.version': '1.0.0',
        'deployment.environment': process.env.NODE_ENV || 'development',
    }),
    traceExporter: exporter,
    instrumentations: [
        new instrumentation_http_1.HttpInstrumentation({
            ignoreIncomingRequestHook: (request) => {
                const ignoredPaths = ['/health', '/metrics'];
                return ignoredPaths.includes(request.url || '');
            },
        }),
        new instrumentation_express_1.ExpressInstrumentation(),
        new instrumentation_nestjs_core_1.NestInstrumentation(),
    ],
});
sdk.start();
console.log('✅ OpenTelemetry tracing started');
console.log(`   Exporter: ${exporter['_url']}`);
console.log(`   Service: ${serviceName}`);
//# sourceMappingURL=tracing.js.map