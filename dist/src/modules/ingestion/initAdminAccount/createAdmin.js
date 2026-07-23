"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAdmin = createAdmin;
const bcrypt_1 = __importDefault(require("bcrypt"));
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function createAdmin() {
    try {
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
        const adminName = process.env.ADMIN_NAME || 'Super Admin';
        const existingAdmin = await prisma.user.findFirst({
            where: { role: 'admin' }
        });
        if (existingAdmin) {
            console.log('⚠️ Admin already exists, skipping creation.');
            return;
        }
        const hashedPassword = await bcrypt_1.default.hash(adminPassword, 10);
        const admin = await prisma.user.create({
            data: {
                name: adminName,
                email: adminEmail,
                password: hashedPassword,
                role: 'admin',
                isActive: true,
            },
        });
        const session = await prisma.session.create({
            data: {
                user_id: admin.id,
                token: 'admin-session-token',
                expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
                started_at: new Date(),
            },
        });
        console.log('✅ Admin user created successfully');
        console.log(`📧 Email: ${admin.email}`);
        console.log(`🆔 ID: ${admin.id}`);
        if (process.env.NODE_ENV !== 'production') {
            console.log(`\n🔑 Admin Password: ${adminPassword}`);
            console.log('⚠️  Please change this password in production!');
        }
    }
    catch (error) {
        console.error('❌ Failed to create admin:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}
//# sourceMappingURL=createAdmin.js.map