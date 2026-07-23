import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class SessionCleanupService {
  private prisma: PrismaClient;

  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });
  }

  @Cron(CronExpression.EVERY_HOUR) // Каждые час
  async cleanupExpiredSessions() {
    const now = new Date();
    await this.prisma.session.updateMany({
      where: {
        expires_at: {
          lt: now,
        },
        ended_at: null,
      },
      data: {
        ended_at: now,
      },
    });
    console.log('Expired sessions cleaned up');
  }
}
