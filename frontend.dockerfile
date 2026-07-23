FROM node:22-slim

# Устанавливаем OpenSSL для Prisma
RUN apt-get update -y && apt-get install -y openssl && npm cache clean --force

WORKDIR /app

# Копируем package.json из папки frontend
COPY frontend/package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем исходники из папки frontend (исключаем node_modules)
COPY frontend/ . --ignore=node_modules

# Открываем порт Vite
EXPOSE 5173

# Запускаем Vite dev сервер
CMD ["npm", "run", "dev"]
