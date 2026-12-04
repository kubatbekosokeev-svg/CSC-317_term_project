const express = require('express');
const path = require('path');
const { categories, products } = require('./data/products');

const app = express();
const PORT = 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// so the navbar can list the categories on every page
app.locals.categories = categories;

// Home
app.get('/', (req, res) => {
  res.render('pages/home', { title: 'Home', products: products.slice(0, 3) });
});

// Shop (all products)
app.get('/shop', (req, res) => {
  res.render('shop/index', { title: 'Shop', heading: 'All products', products });
});

// Category pages: /shop/bars, /shop/powders
app.get('/shop/:category', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.category);
  if (!category) return res.status(404).send('Category not found');
  const list = products.filter((p) => p.category === category.slug);
  res.render('shop/index', { title: category.name, heading: category.name, products: list });
});

// Product pages: /products/salted-caramel-bar etc.
app.get('/products/:slug', (req, res) => {
  const product = products.find((p) => p.slug === req.params.slug);
  if (!product) return res.status(404).send('Product not found');
  res.render('products/product', { title: product.name, product });
});

// Cart (sample items for now)
// TODO (Part 3): real cart that saves what the user adds
app.get('/cart', (req, res) => {
  const items = [
    { product: products[0], qty: 2 },
    { product: products[2], qty: 1 }
  ];
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  res.render('pages/cart', { title: 'Cart', items, total });
});

// Login
app.get('/login', (req, res) => {
  res.render('account/login', { title: 'Log in' });
});

// TODO (Part 3): check the email and password against the database
app.post('/login', (req, res) => {
  res.redirect('/profile');
});

// Profile (sample user for now)
app.get('/profile', (req, res) => {
  const user = { name: 'Sample User', email: 'user@example.com' };
  const orders = [
    { number: 1001, date: 'Nov 28, 2026', total: 72 },
    { number: 1002, date: 'Nov 14, 2026', total: 54 }
  ];
  res.render('account/profile', { title: 'Profile', user, orders });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
