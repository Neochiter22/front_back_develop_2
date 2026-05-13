# Практическая работа 4

Тема: API + React.

Сделан простой интернет-магазин на React и Express.

## Что есть в работе

- backend на Express
- frontend на React
- связь между клиентом и сервером через axios
- CRUD для товаров
- CORS
- 10 стартовых товаров

## Поля товара

- id
- title
- category
- description
- price
- stock
- rating
- photo

## Как запустить

### Сервер

```bash
cd my-shop/server
npm install
npm start
```

Сервер запускается на `http://localhost:3000`

### Клиент

```bash
cd my-shop/client
npm install
npm start
```

Клиент запускается на `http://localhost:3001`

## Маршруты API

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`
