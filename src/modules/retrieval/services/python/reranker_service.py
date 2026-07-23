from fastapi import FastAPI
from pydantic import BaseModel  # Pydantic - для валидации данных и создания моделей
from sentence_transformers import CrossEncoder  # CrossEncoder - модель для оценки релевантности пары
import uvicorn  # Uvicorn - ASGI сервер для запуска FastAPI приложений

# Создаем экземпляр FastAPI приложения
# FastAPI автоматически генерирует документацию (Swagger UI) по адресу /docs
app = FastAPI()

# Загружаем предобученную модель CrossEncoder
# Она оценивает, насколько документ релевантен запросу, возвращая оценку от 0 до 1
model = CrossEncoder("BAAI/bge-reranker-large")

class RerankRequest(BaseModel):
    query: str
    documents: list[str]

@app.post("/rerank")
def rerank(req: RerankRequest):
    # Создаем список пар (запрос, документ) для всех документов
    # Пример: pairs = [("Что такое ML?", "Python - язык"), ("Что такое ML?", "ML - подмножество AI")]
    # Это нужно потому, что CrossEncoder принимает на вход список пар для оценки
    pairs = [(req.query, doc) for doc in req.documents]

    # Модель предсказывает оценки релевантности для каждой пары
    # Возвращает список чисел типа float, где каждое число - релевантность от 0 (не релевантно) до 1 (очень релевантно)
    scores = model.predict(pairs)

    # Сортируем документы по убыванию оценки (от самого релевантного к наименее)
    # zip объединяет документы и оценки в пары
    # sorted сортирует по второму элементу (x[1] - это оценка), reverse=True означает по убыванию
    ranked = sorted(
        zip(req.documents, scores),  # Создаем пары (документ, оценка)
        key=lambda x: x[1],          # Ключ сортировки - второй элемент (оценка)
        reverse=True,                # Сортировка от большего к меньшему
    )

    # Формируем ответ в виде JSON
    # Для каждого документа создаем объект с текстом и оценкой
    # float(score) - явно преобразуем в float для JSON сериализации
    return {
        "results": [
            {"text": doc, "score": float(score)}  # Каждый результат: текст документа и его оценка
            for doc, score in ranked
        ]
    }


# Точка входа при запуске файла напрямую (не при импорте как модуля)
# Например: python reranker_service.py
if __name__ == "__main__":
    # Выводим информационные сообщения в консоль
    print("Starting Reranker Service on port 8000")
    print("Loading model: BAAI/bge-reranker-large")

    # Запускаем Uvicorn ASGI сервер
    uvicorn.run(
        app,                    # FastAPI приложение, которое нужно запустить
        host="0.0.0.0",        # Слушаем все сетевые интерфейсы (доступно извне контейнера)
        port=8000,             # Порт, на котором будет работать сервер
        log_level="info"       # Уровень логирования (info, debug, warning, error)
    )
