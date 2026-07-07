const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const prisma = require('./lib/prisma');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const CART_COOKIE = 'cart_id';

async function getOrCreateCart(req, res) {
  const existingId = req.cookies[CART_COOKIE];

  if (existingId) {
    const cart = await prisma.cart.findUnique({ where: { id: existingId } });
    if (cart) return cart;
  }

  const cart = await prisma.cart.create({ data: {} });
  res.cookie(CART_COOKIE, cart.id, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });
  return cart;
}

function serializeProduct(product) {
  return {
    ...product,
    price: product.priceCents / 100,
    sizes: product.sizes.split(',').filter(Boolean),
    gallery: product.gallery.split(',').filter(Boolean),
  };
}

app.get('/api/products', async (req, res) => {
  const { category, gender, isNew, isBestSeller, isSale } = req.query;
  const where = {};
  if (category) where.category = category;
  if (gender) where.gender = gender.toUpperCase();
  if (isNew) where.isNew = isNew === 'true';
  if (isBestSeller) where.isBestSeller = isBestSeller === 'true';
  if (isSale) where.isSale = isSale === 'true';

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: 'asc' },
  });
  res.json(products.map(serializeProduct));
});

app.get('/api/products/:slug', async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
  });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(serializeProduct(product));
});

app.get('/api/cart', async (req, res) => {
  const cart = await getOrCreateCart(req, res);
  const items = await prisma.cartItem.findMany({
    where: { cartId: cart.id },
    include: { product: true },
    orderBy: { id: 'asc' },
  });

  const serialized = items.map((item) => ({
    id: item.id,
    size: item.size,
    quantity: item.quantity,
    product: serializeProduct(item.product),
  }));

  const subtotal = serialized.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  res.json({ items: serialized, subtotal });
});

app.post('/api/cart', async (req, res) => {
  const { productId, size, quantity } = req.body;
  if (!productId || !size) {
    return res.status(400).json({ error: 'productId and size are required' });
  }

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const cart = await getOrCreateCart(req, res);
  const qty = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;

  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId_size: { cartId: cart.id, productId, size } },
  });

  const item = existing
    ? await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + qty },
      })
    : await prisma.cartItem.create({
        data: { cartId: cart.id, productId, size, quantity: qty },
      });

  res.status(201).json(item);
});

app.patch('/api/cart/:itemId', async (req, res) => {
  const { quantity } = req.body;
  if (!Number.isFinite(quantity)) {
    return res.status(400).json({ error: 'quantity must be a number' });
  }

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: req.params.itemId } });
    return res.json({ deleted: true });
  }

  const item = await prisma.cartItem.update({
    where: { id: req.params.itemId },
    data: { quantity },
  });
  res.json(item);
});

app.delete('/api/cart/:itemId', async (req, res) => {
  await prisma.cartItem.delete({ where: { id: req.params.itemId } });
  res.status(204).end();
});

app.get('/shop-all', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'shop-all.html'));
});

app.get('/new-arrivals', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'new-arrivals.html'));
});

app.get('/men', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'men.html'));
});

app.get('/women', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'women.html'));
});

app.get('/best-sellers', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'best-sellers.html'));
});

app.get('/search', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'search.html'));
});

app.get('/sale', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'sale.html'));
});

app.get('/product/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'product.html'));
});

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cart.html'));
});

app.listen(port, () => {
  console.log(`ELIZABETH storefront running at http://localhost:${port}`);
});
