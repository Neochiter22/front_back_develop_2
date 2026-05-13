# Практическая работа 5

Расширенный REST API со Swagger для интернет-магазина товаров.

## Что есть в работе

- клиент на React
- сервер на Express
- CRUD для товаров
- Swagger UI по адресу `http://localhost:3000/api-docs`
- JSDoc-аннотации для всех основных методов API

## Структура

- `client` — фронтенд React
- `server` — backend Express + Swagger

## Запуск сервера

```bash
cd server
npm install
npm start
```

После запуска:
- API: `http://localhost:3000/api/products`
- Swagger UI: `http://localhost:3000/api-docs`

## Запуск клиента

```bash
cd client
npm install
npm start
```

Клиент откроется на `http://localhost:3001`.

## Что можно показать на защите

1. Открыть `GET /api/products` в Swagger.
2. Нажать **Try it out** и получить список товаров.
3. Создать новый товар через `POST /api/products`.
4. Обновить товар через `PATCH /api/products/{id}`.
5. Удалить товар через `DELETE /api/products/{id}`.
