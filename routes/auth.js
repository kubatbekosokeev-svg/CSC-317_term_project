// Sign up, log in, log out and profile

const express = require('express');
const users = require('../models/users');
const cart = require('../models/cart');
const orders = require('../models/orders');
const { requireLogin, flash } = require('../middleware/auth');

const router = express.Router();

// Only allow redirects to pages on this site
function safeNext(next) {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : '/profile';
}

// GET /register
router.get('/register', (req, res) => {
  res.render('account/register', { title: 'Sign up', errors: [], values: {} });
});

// POST /register  creates the user, then logs them in
router.post('/register', (req, res) => {
  const username = (req.body.username || '').trim();
  const password = req.body.password || '';
  const confirm = req.body.confirm || '';
  const errors = [];

  if (!/^[A-Za-z0-9_]{3,30}$/.test(username)) {
    errors.push('Username must be 3 to 30 letters, numbers or underscores.');
  } else if (users.findByUsername(username)) {
    errors.push('That username is taken.');
  }
  if (password.length < 6) errors.push('Password must be at least 6 characters.');
  if (password !== confirm) errors.push('Passwords do not match.');

  if (errors.length) {
    return res.status(400).render('account/register', { title: 'Sign up', errors, values: { username } });
  }

  const user = users.create(username, password);
  req.session.userId = user.id;
  flash(req, 'success', `Welcome, ${user.username}! Your account was created.`);
  res.redirect('/profile');
});

// GET /login
router.get('/login', (req, res) => {
  res.render('account/login', { title: 'Log in', errors: [], values: {}, next: req.query.next || '' });
});

// POST /login  checks the username and password against the database
router.post('/login', (req, res) => {
  const username = (req.body.username || '').trim();
  const password = req.body.password || '';
  const user = users.checkLogin(username, password);

  if (!user) {
    return res.status(401).render('account/login', {
      title: 'Log in', errors: ['Wrong username or password.'], values: { username }, next: req.body.next || ''
    });
  }

  req.session.userId = user.id;
  flash(req, 'success', `Welcome back, ${user.username}.`);
  res.redirect(safeNext(req.body.next));
});

// GET /logout  ends the session (the cart stays saved in the database)
router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

// GET /profile
router.get('/profile', requireLogin, (req, res) => {
  const userId = res.locals.user.id;
  res.render('account/profile', {
    title: 'Profile', cart: cart.getItems(userId), orders: orders.listForUser(userId)
  });
});

module.exports = router;
