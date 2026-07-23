"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./common/interceptors/tracing");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const createAdmin_1 = require("./modules/ingestion/initAdminAccount/createAdmin");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        snapshot: true,
        abortOnError: false,
    });
    app.enableCors({
        origin: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    try {
        await (0, createAdmin_1.createAdmin)();
        await app.listen(process.env.PORT ?? 3000);
    }
    catch (error) {
        console.error('Failed to start application:', error);
        process.exit(1);
    }
    console.log(`🚀 Application running on: http://localhost:${process.env.PORT ?? 3000}`);
    console.log(`🔍 Devtools available on: http://localhost:8000`);
    console.log(`Admin Account Is Created!!!`);
}
bootstrap();
//# sourceMappingURL=main.js.map