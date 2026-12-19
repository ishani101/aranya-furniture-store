// ARANYA furniture store API. No database needed: orders, messages and sign-ups are
// saved as JSON files in backend/data.
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, PRODUCTS, COUPONS } from './catalog.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(here, '..', 'data');
const DIST_DIR = path.resolve(here, '..', '..', 'frontend', 'dist');
const MEDIA_DIR = path.resolve(here, '..', '..', 'frontend', 'public', 'media');
const PORT = Number(process.env.PORT) || 5050;

fs.mkdirSync(DATA_DIR, { recursive: true });

function readList(name) {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${name}.json`), 'utf8'));
  } catch {
    return [];
  }
}
function writeList(name, list) {
  const file = path.join(DATA_DIR, `${name}.json`);
  fs.writeFileSync(file + '.tmp', JSON.stringify(list, null, 2));
  fs.renameSync(file + '.tmp', file);
}

const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v) => /^[0-9+\-\s]{8,16}$/.test(v);

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => res.json({ ok: true, products: PRODUCTS.length }));

app.get('/api/categories', (req, res) => {
  res.json(CATEGORIES.map((c) => ({ ...c, count: PRODUCTS.filter((p) => p.category === c.id).length })));
});

app.get('/api/products', (req, res) => {
  const { category, q, sort, min, max, tag } = req.query;
  let list = PRODUCTS.slice();
  if (category && category !== 'all') list = list.filter((p) => p.category === category);
  if (tag === 'new') list = list.filter((p) => p.isNew);
  if (tag === 'featured') list = list.filter((p) => p.featured);
  if (q) {
    const term = String(q).toLowerCase();
    // also match the category name, so "sofa" finds everything under "Sofas & chairs"
    const catName = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
    list = list.filter((p) => `${p.name} ${p.color} ${p.material} ${p.category} ${catName[p.category] || ''}`.toLowerCase().includes(term));
  }
  if (min) list = list.filter((p) => p.price >= Number(min));
  if (max) list = list.filter((p) => p.price <= Number(max));
  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'discount') list.sort((a, b) => b.mrp - b.price - (a.mrp - a.price));
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  res.json(list);
});

app.get('/api/products/:slug', (req, res) => {
  const product = PRODUCTS.find((p) => p.slug === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug)
    .concat(PRODUCTS.filter((p) => p.category !== product.category && p.featured))
    .slice(0, 4);
  res.json({ product, related });
});

app.post('/api/coupon', (req, res) => {
  const code = clean(req.body?.code, 30).toUpperCase();
  const c = COUPONS[code];
  if (!c) return res.status(404).json({ error: 'This code is not valid' });
  res.json({ code, ...c });
});

app.post('/api/orders', (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items.slice(0, 50) : [];
  const c = req.body?.customer || {};
  const customer = {
    name: clean(c.name, 80), phone: clean(c.phone, 20), email: clean(c.email, 120),
    address: clean(c.address, 300), city: clean(c.city, 60), pincode: clean(c.pincode, 10)
  };
  const problems = [];
  if (customer.name.length < 2) problems.push('name');
  if (!isPhone(customer.phone)) problems.push('phone');
  if (customer.email && !isEmail(customer.email)) problems.push('email');
  if (customer.address.length < 6) problems.push('address');
  if (customer.city.length < 2) problems.push('city');
  if (!/^\d{6}$/.test(customer.pincode)) problems.push('pincode');
  if (problems.length) return res.status(400).json({ error: 'Please check: ' + problems.join(', '), fields: problems });

  // Prices always come from the server catalogue, never from the browser.
  const lines = [];
  for (const it of items) {
    const p = PRODUCTS.find((x) => x.slug === it.slug);
    const qty = Math.max(1, Math.min(10, Number(it.qty) || 1));
    if (p) lines.push({ slug: p.slug, name: p.name, price: p.price, qty, total: p.price * qty });
  }
  if (!lines.length) return res.status(400).json({ error: 'Your cart is empty' });

  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const coupon = COUPONS[clean(req.body?.coupon, 30).toUpperCase()];
  const discount = coupon ? Math.round((subtotal * coupon.percent) / 100) : 0;
  const delivery = subtotal - discount >= 25000 ? 0 : 999;
  const order = {
    id: 'AR' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase(),
    createdAt: new Date().toISOString(),
    payment: 'Cash on delivery',
    status: 'placed',
    customer, lines, subtotal, discount, delivery,
    total: subtotal - discount + delivery,
    coupon: coupon ? clean(req.body.coupon, 30).toUpperCase() : null
  };
  const orders = readList('orders');
  orders.push(order);
  writeList('orders', orders);
  res.status(201).json(order);
});

app.post('/api/subscribe', (req, res) => {
  const email = clean(req.body?.email, 120).toLowerCase();
  const phone = clean(req.body?.phone, 20);
  if (!isEmail(email) && !isPhone(phone)) return res.status(400).json({ error: 'Enter a valid email or phone number' });
  const list = readList('subscribers');
  if (!list.some((s) => (email && s.email === email) || (phone && s.phone === phone))) {
    list.push({ email: isEmail(email) ? email : '', phone: isPhone(phone) ? phone : '', at: new Date().toISOString() });
    writeList('subscribers', list);
  }
  res.status(201).json({ ok: true, code: 'ARANYA10' });
});

app.post('/api/contact', (req, res) => {
  const msg = { name: clean(req.body?.name, 80), email: clean(req.body?.email, 120), message: clean(req.body?.message, 2000) };
  if (msg.name.length < 2 || !isEmail(msg.email) || msg.message.length < 5)
    return res.status(400).json({ error: 'Please fill in your name, a valid email and a message' });
  const list = readList('messages');
  list.push({ ...msg, at: new Date().toISOString() });
  writeList('messages', list);
  res.status(201).json({ ok: true });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// Production mode (`npm run prod`): serve the built site and the media from this server.
app.use('/media', express.static(MEDIA_DIR, { maxAge: '7d' }));
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get(/^\/(?!api|media).*/, (req, res) => res.sendFile(path.join(DIST_DIR, 'index.html')));
} else {
  app.get('/', (req, res) =>
    res.type('text').send('ARANYA API is running. Open the website at http://localhost:5173 (run "npm start" in the project root).'));
}

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => console.log(`✔ ARANYA API on http://localhost:${PORT}`));
