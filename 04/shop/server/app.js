const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
const port = 3000;

let products = [
  {
    id: nanoid(6),
    title: 'Игровая мышь Storm X7',
    category: 'Периферия',
    description: 'Проводная мышь с RGB-подсветкой и шестью кнопками.',
    price: 2490,
    stock: 14,
    rating: 4.7,
    photo: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Механическая клавиатура Orion K87',
    category: 'Периферия',
    description: 'Компактная клавиатура на красных свитчах для игр и учёбы.',
    price: 5990,
    stock: 8,
    rating: 4.8,
    photo: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Наушники Pulse Sound Pro',
    category: 'Аудио',
    description: 'Полноразмерная гарнитура с мягкими амбушюрами и микрофоном.',
    price: 4790,
    stock: 11,
    rating: 4.6,
    photo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Коврик Control Pad XL',
    category: 'Аксессуары',
    description: 'Большой коврик с гладким покрытием для точного позиционирования.',
    price: 1290,
    stock: 22,
    rating: 4.5,
    photo: 'https://images.unsplash.com/photo-1616628182509-6edc5e5c7068?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Веб-камера Stream View 1080p',
    category: 'Стриминг',
    description: 'Камера для созвонов и стримов с Full HD и автофокусом.',
    price: 3890,
    stock: 6,
    rating: 4.4,
    photo: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Микрофон Voice Cast Mini',
    category: 'Стриминг',
    description: 'USB-микрофон для стримов, звонков и записи голоса.',
    price: 4290,
    stock: 9,
    rating: 4.6,
    photo: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Монитор SkyView 24',
    category: 'Мониторы',
    description: '24-дюймовый монитор с частотой 144 Гц и IPS-матрицей.',
    price: 14990,
    stock: 5,
    rating: 4.9,
    photo: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Подставка для ноутбука Lift Desk',
    category: 'Аксессуары',
    description: 'Металлическая складная подставка для ноутбуков до 15.6 дюйма.',
    price: 1890,
    stock: 17,
    rating: 4.3,
    photo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'Игровой контроллер AeroPad',
    category: 'Периферия',
    description: 'Беспроводной контроллер для ПК с виброоткликом.',
    price: 3290,
    stock: 13,
    rating: 4.2,
    photo: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: nanoid(6),
    title: 'RGB-лента Room Glow',
    category: 'Подсветка',
    description: 'Подсветка рабочего места с управлением через пульт.',
    price: 990,
    stock: 30,
    rating: 4.1,
    photo: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80'
  }
];

app.use(cors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
    if (req.method === 'POST' || req.method === 'PATCH') {
      console.log('Body:', req.body);
    }
  });
  next();
});

function normalizeNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function validateProductBody(body, isPatch = false) {
  const errors = [];

  if (!isPatch || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('Название обязательно');
    }
  }

  if (!isPatch || body.category !== undefined) {
    if (typeof body.category !== 'string' || !body.category.trim()) {
      errors.push('Категория обязательна');
    }
  }

  if (!isPatch || body.description !== undefined) {
    if (typeof body.description !== 'string' || !body.description.trim()) {
      errors.push('Описание обязательно');
    }
  }

  if (!isPatch || body.price !== undefined) {
    const price = normalizeNumber(body.price);
    if (price === null || price < 0) {
      errors.push('Цена должна быть числом не меньше 0');
    }
  }

  if (!isPatch || body.stock !== undefined) {
    const stock = normalizeNumber(body.stock);
    if (stock === null || stock < 0) {
      errors.push('Количество на складе должно быть числом не меньше 0');
    }
  }

  if (body.rating !== undefined) {
    const rating = normalizeNumber(body.rating);
    if (rating === null || rating < 0 || rating > 5) {
      errors.push('Рейтинг должен быть числом от 0 до 5');
    }
  }

  return errors;
}

function mapProduct(body, oldProduct = {}) {
  return {
    ...oldProduct,
    title: body.title !== undefined ? body.title.trim() : oldProduct.title,
    category: body.category !== undefined ? body.category.trim() : oldProduct.category,
    description: body.description !== undefined ? body.description.trim() : oldProduct.description,
    price: body.price !== undefined ? Number(body.price) : oldProduct.price,
    stock: body.stock !== undefined ? Number(body.stock) : oldProduct.stock,
    rating: body.rating !== undefined && body.rating !== '' ? Number(body.rating) : (oldProduct.rating ?? 0),
    photo: body.photo !== undefined ? String(body.photo).trim() : (oldProduct.photo ?? '')
  };
}

function findProductOr404(id, res) {
  const product = products.find((item) => item.id === id);
  if (!product) {
    res.status(404).json({ error: 'Товар не найден' });
    return null;
  }
  return product;
}

app.get('/', (req, res) => {
  res.send('My Shop API is working');
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

app.post('/api/products', (req, res) => {
  const errors = validateProductBody(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const newProduct = {
    id: nanoid(6),
    ...mapProduct(req.body)
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;

  if (
    req.body?.title === undefined &&
    req.body?.category === undefined &&
    req.body?.description === undefined &&
    req.body?.price === undefined &&
    req.body?.stock === undefined &&
    req.body?.rating === undefined &&
    req.body?.photo === undefined
  ) {
    return res.status(400).json({ error: 'Нет полей для обновления' });
  }

  const errors = validateProductBody(req.body, true);
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  Object.assign(product, mapProduct(req.body, product));
  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const exists = products.some((item) => item.id === req.params.id);
  if (!exists) {
    return res.status(404).json({ error: 'Товар не найден' });
  }

  products = products.filter((item) => item.id !== req.params.id);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
