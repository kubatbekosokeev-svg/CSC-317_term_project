const express = require('express');
const session = require('express-session');
const path = require('path');

const products = require('./models/products'); // also opens the database
const { loadUser } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Pug templates live in /views
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Read form data, serve CSS and images from /public
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Sessions remember who is logged in (a cookie holds the session id)
app.use(session({
  secret: process.env.SESSION_SECRET || 'manas-protein-dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// so the navbar can list the categories on every page (read once from the database)
app.locals.categories = products.getCategories();
app.locals.money = (n) => `$${Number(n).toFixed(2)}`;

// Logged-in user and cart count for every page
app.use(loadUser);

// Routes
app.use(require('./routes/pages'));
app.use(require('./routes/shop'));
app.use(require('./routes/auth'));
app.use(require('./routes/cart'));

// 404: no route matched
app.use((req, res) => {
  res.status(404).render('pages/404', { title: 'Not found' });
});

// 500: something crashed
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('pages/404', { title: 'Error', error: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
