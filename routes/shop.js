// Shop, category pages and product pages

const express = require('express');
const products = require('../models/products');

const router = express.Router();

// GET /shop  all products
router.get('/shop', (req, res) => {
  res.render('shop/index', {
    title: 'Shop', heading: 'All products', activeCategory: null, products: products.getAll()
  });
});

// GET /shop/bars, /shop/powders, ...
router.get('/shop/:category', (req, res, next) => {
  const category = products.getCategory(req.params.category);
  if (!category) return next(); // falls through to the 404 page
  res.render('shop/index', {
    title: category.name, heading: category.name, activeCategory: category.slug,
    products: products.getByCategory(category.slug)
  });
});

// GET /products/salted-caramel-bar
router.get('/products/:slug', (req, res, next) => {
  const product = products.getBySlug(req.params.slug);
  if (!product) return next();
  res.render('products/product', {
    title: product.name, product, related: products.getRelated(product)
  });
});

module.exports = router;
