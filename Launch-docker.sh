#!/bin/bash
clear
echo "ЗАПУСК ВСЕХ СЕРВИСОВ"
npm run build
ls dist
# Создаем папки для данных если их нет
mkdir -p DB/{postgres,redis,qdrant,ollama,init}

docker-compose down
docker rm -f postgres ollama qdrant redis app 2>/dev/null

# Запускаем сервисы БД (без приложения)
docker-compose up -d postgres redis qdrant ollama

# Ждём, пока PostgreSQL полностью поднимется (можно проверить через docker-compose logs)
sleep 5

# ТЕПЕРЬ БД ЗАПУЩЕНА, МОЖНО ДЕЛАТЬ МИГРАЦИИ
echo "📦 Выполняем миграции Prisma..."

npx prisma migrate dev --name init
# Выполняем миграции с хоста, указывая правильный DATABASE_URL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rag_db?schema=public" \
npx prisma migrate deploy


docker-compose up --build


# Проверяем healthcheck статусы
echo ""
echo "🩺 Healthcheck статусы:"
for service in postgres redis qdrant app; do
  status=$(docker inspect --format='{{.State.Health.Status}}' $service 2>/dev/null)
  if [ -n "$status" ]; then
    echo "  - $service: $status"
  fi
done

echo ""
echo "═══════════════════════════════════════"
echo "   ✅ ГОТОВО!"
echo "═══════════════════════════════════════"
echo ""
echo "📍 Доступные сервисы:"
echo "  - PostgreSQL: localhost:5432 (данные в ./DB/postgres)"
echo "  - Redis: localhost:6379 (данные в ./DB/redis)"
echo "  - Qdrant: http://localhost:6333 (данные в ./DB/qdrant)"
echo "  - Ollama: http://localhost:11433 (данные в ./DB/ollama)"
echo "  - App: http://localhost:3000"
echo ""
