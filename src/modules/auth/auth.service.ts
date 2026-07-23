import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private prisma: PrismaClient;

  constructor(private readonly jwtService: JwtService) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });
  }

  async login(loginDto: LoginDto): Promise<{ access_token: string }> {
    const { email, password } = loginDto;

    // Найти пользователя по email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    // Проверить пароль
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    // Проверить, активен ли пользователь
    if (!user.isActive) {
      throw new UnauthorizedException('Аккаунт не активен');
    }

    // Создать JWT токен
    const payload = { sub: user.id, email: user.email, role: user.role };
    const access_token = this.jwtService.sign(payload);

    // Срок действия токена (например, 1 час)
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1);

    // Сохранить сессию в БД
    await this.prisma.session.create({
      data: {
        user_id: user.id,
        token: access_token,
        expires_at: expiresAt,
      },
    });

    return { access_token };
  }

  async logout(token: string): Promise<void> {
    // Найти сессию по токену и завершить её
    await this.prisma.session.updateMany({
      where: { token },
      data: { ended_at: new Date() },
    });
  }

  async validateToken(token: string): Promise<any> {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch (error) {
      throw new UnauthorizedException('Неверный токен');
    }
  }
}
