// Cart, checkout and order pages. All of these need a logged-in user.

const express = require('express');
const products = require('../models/products');
const cart = require('../models/cart');
const orders = require('../models/orders');
const { requireLogin, flash } = require('../middleware/auth');

const router = express.Router();

function toQuantity(value, fallback = 1) {
  const n = parseInt(value, 10);
  return Number.isNaN(n) ? fallback : n;
}

// GET /cart
router.get('/cart', requireLogin, (req, res) => {
  res.render('pages/cart', { title: 'Cart', cart: cart.getItems(res.locals.user.id) });
});

// POST /cart/add  (from a product page)
router.post('/cart/add', (req, res) => {
  const product = products.getBySlug(req.body.slug);
  if (!product) return res.redirect('/shop');

  if (!res.locals.user) {
    flash(req, 'info', 'Log in to add items to your cart.');
    return res.redirect(`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`);
  }

  const qty = Math.max(1, toQuantity(req.body.qty));
  cart.add(res.locals.user.id, product.id, qty);
  flash(req, 'success', `Added ${qty} × ${product.name} to your cart.`);
  res.redirect(req.body.back === 'product' ? `/products/${product.slug}` : '/cart');
});

// POST /cart/update  change the quantity (0 removes it)
router.post('/cart/update', requireLogin, (req, res) => {
  const product = products.getBySlug(req.body.slug);
  if (product) cart.setQuantity(res.locals.user.id, product.id, Math.max(0, toQuantity(req.body.qty, 0)));
  res.redirect('/cart');
});

// POST /cart/remove
router.post('/cart/remove', requireLogin, (req, res) => {
  const product = products.getBySlug(req.body.slug);
  if (product) {
    cart.remove(res.locals.user.id, product.id);
    flash(req, 'info', `Removed ${product.name} from your cart.`);
  }
  res.redirect('/cart');
});

// GET /checkout
router.get('/checkout', requireLogin, (req, res) => {
  const current = cart.getItems(res.locals.user.id);
  if (current.items.length === 0) return res.redirect('/cart');
  res.render('pages/checkout', { title: 'Checkout', cart: current, errors: [], values: {} });
});

// POST /checkout  mock payment: checks the form, saves the order, empties the cart
router.post('/checkout', requireLogin, (req, res) => {
  const userId = res.locals.user.id;
  const current = cart.getItems(userId);
  if (current.items.length === 0) return res.redirect('/cart');

  const values = {
    fullName: (req.body.fullName || '').trim(),
    address: (req.body.address || '').trim(),
    city: (req.body.city || '').trim(),
    zip: (req.body.zip || '').trim(),
    expiry: (req.body.expiry || '').trim()
  };
  const cardNumber = (req.body.cardNumber || '').replace(/\s+/g, '');
  const errors = [];
  if (!values.fullName) errors.push('Full name is required.');
  if (!values.address) errors.push('Address is required.');
  if (!values.city) errors.push('City is required.');
  if (!/^\d{5}$/.test(values.zip)) errors.push('ZIP code must be 5 digits.');
  if (!/^\d{16}$/.test(cardNumber)) errors.push('Card number must be 16 digits (use 4242 4242 4242 4242).');
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiry)) errors.push('Expiry must look like 12/28.');

  if (errors.length) {
    return res.status(400).render('pages/checkout', { title: 'Checkout', cart: current, errors, values });
  }

  // Mock payment: nothing is charged and only the last 4 digits are saved
  const orderId = orders.placeOrder(userId, { ...values, cardLast4: cardNumber.slice(-4) });
  res.redirect(`/orders/${orderId}`);
});

// GET /orders/12  order confirmation / details
router.get('/orders/:id', requireLogin, (req, res, next) => {
  const order = orders.getForUser(toQuantity(req.params.id, 0), res.locals.user.id);
  if (!order) return next();
  res.render('pages/order', { title: `Order #${order.id}`, order });
});

module.exports = router;
