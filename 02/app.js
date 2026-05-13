const express = require('express');

const app = express();
const port = 3000;

let products = [
  { id: 1, name: 'Ноутбук', price: 65000 },
  { id: 2, name: 'Смартфон', price: 32000 },
  { id: 3, name: 'Клавиатура', price: 4500 }
];

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('API для работы со списком товаров');
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(item => item.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Товар не найден' });
  }

  res.json(product);
});

app.post('/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Нужно передать название и стоимость' });
  }

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Название должно быть непустой строкой' });
  }

  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({ error: 'Стоимость должна быть положительным числом' });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map(item => item.id)) + 1 : 1,
    name: name.trim(),
    price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(item => item.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Товар не найден' });
  }

  const { name, price } = req.body;

  if (name === undefined && price === undefined) {
    return res.status(400).json({ error: 'Нет данных для обновления' });
  }

  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Название должно быть непустой строкой' });
    }
    product.name = name.trim();
  }

  if (price !== undefined) {
    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ error: 'Стоимость должна быть положительным числом' });
    }
    product.price = price;
  }

  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Товар не найден' });
  }

  products.splice(index, 1);
  res.json({ message: 'Товар удалён' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});