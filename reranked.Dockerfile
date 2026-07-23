FROM python:3.11-slim

WORKDIR /app

# Установка ТОЛЬКО необходимых системных зависимостей (без build-essential)
RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Копирование и установка Python зависимостей (с кэшированием)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Копирование кода
COPY src/modules/retrieval/services/python/ /app/

EXPOSE 8000

CMD ["python", "main.py"]
