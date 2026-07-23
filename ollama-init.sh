#!/bin/sh

echo "📦 Установка моделей Ollama..."

# Удалить старые модели если нужно
ollama list

# Скачать русскоязычную модель saiga
ollama run bambucha/saiga-llama3:8b

# Скачать модель для эмбеддингов
echo "🔄 Скачивание all-minilm..."
ollama pull all-minilm

echo "✅ Модели установлены:"
ollama list
