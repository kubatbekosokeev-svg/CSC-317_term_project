// Runs before every route.

const users = require('../models/users');
const cart = require('../models/cart');

// Puts the logged-in user, cart count and one-time messages
// into res.locals so every Pug template can use them.
function loadUser(req, res, next) {
  res.locals.user = null;
  res.locals.cartCount = 0;
  if (req.session.userId) {
    const user = users.findById(req.session.userId);
    if (user) {
      res.locals.user = user;
      res.locals.cartCount = cart.count(user.id);
    } else {
      delete req.session.userId; // user no longer exists (for example after reset-db)
    }
  }
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.searchQuery = '';
  next();
}

// Use on routes that need a logged-in user. Sends others to the login page
// and remembers where they were going.
function requireLogin(req, res, next) {
  if (res.locals.user) return next();
  req.session.flash = { type: 'info', text: 'Please log in first.' };
  res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
}

// A message shown once on the next page, like "Added to cart."
function flash(req, type, text) {
  req.session.flash = { type, text };
}

module.exports = { loadUser, requireLogin, flash };
