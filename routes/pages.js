// Home, about, FAQ and search

const express = require('express');
const products = require('../models/products');

const router = express.Router();

// GET /  home page
router.get('/', (req, res) => {
  res.render('pages/home', { title: 'Home', products: products.getFeatured() });
});

// GET /about
router.get('/about', (req, res) => {
  res.render('pages/about', { title: 'About' });
});

// GET /faq
router.get('/faq', (req, res) => {
  res.render('pages/faq', { title: 'FAQ' });
});

// GET /search?q=protein
router.get('/search', (req, res) => {
  const q = (req.query.q || '').toString().trim();
  const results = q ? products.search(q) : [];
  res.locals.searchQuery = q;
  res.render('shop/search', { title: 'Search', q, results });
});

module.exports = router;
