# ============================================
# СТАДИЯ 1: СБОРКА
# ============================================
FROM node:22-slim AS builder

WORKDIR /app

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    openssl \
    && rm -rf /var/lib/apt/lists/*

# Копируем package.json и устанавливаем зависимости
COPY package*.json ./
RUN npm ci

# Копируем Prisma схему и генерируем клиент
COPY prisma ./prisma/
RUN npx prisma generate

# Копируем исходники и собираем
COPY . .
RUN npm run build

# ============================================
# СТАДИЯ 2: ПРОДАКШН
# ============================================
FROM node:22-slim

WORKDIR /app

# Системные зависимости (только необходимые для runtime)
RUN apt-get update && apt-get install -y \
    openssl \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Копируем только собранный билд и production зависимости
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma

# Создаем непривилегированного пользователя
RUN groupadd -r nodejs && useradd -r -g nodejs nodejs
USER nodejs

EXPOSE 3000

# Запускаем скомпилированное приложение
CMD ["node", "dist/src/main.js"]
