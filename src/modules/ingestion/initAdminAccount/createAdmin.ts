import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export async function createAdmin() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminName = process.env.ADMIN_NAME || 'Super Admin';

    // Проверяем, существует ли хоть один admin
    const existingAdmin = await prisma.user.findFirst({
      where: { role: 'admin' }
    });

    if (existingAdmin) {
      console.log('⚠️ Admin already exists, skipping creation.');
      return;
    }

    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // СОЗДАЁМ АДМИНИСТРАТОРА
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
        token: 'admin-session-token', // временный токен для админа
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 часа
        started_at: new Date(),
        // ended_at: null // не указываем, так как сессия активна
      },
    });

    console.log('✅ Admin user created successfully');
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🆔 ID: ${admin.id}`);

    if (process.env.NODE_ENV !== 'production') {
      console.log(`\n🔑 Admin Password: ${adminPassword}`);
      console.log('⚠️  Please change this password in production!');
    }

  } catch (error) {
    console.error('❌ Failed to create admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}
