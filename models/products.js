// All SQL queries about categories and products.

const { db } = require('../db/database');

const PRODUCT_COLUMNS = `
  p.id, p.slug, p.name, p.price, p.size, p.description, p.image,
  c.slug AS category_slug, c.name AS category_name
`;

function getCategories() {
  return db.prepare('SELECT id, slug, name FROM categories ORDER BY id').all();
}

function getCategory(slug) {
  return db.prepare('SELECT id, slug, name FROM categories WHERE slug = ?').get(slug);
}

function getAll() {
  return db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    ORDER BY c.id, p.id
  `).all();
}

function getByCategory(categorySlug) {
  return db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE c.slug = ?
    ORDER BY p.id
  `).all(categorySlug);
}

// The first product of each category, for the home page
function getFeatured() {
  return db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE p.id IN (SELECT MIN(id) FROM products GROUP BY category_id)
    ORDER BY c.id
  `).all();
}

// One product with its stats (protein, calories, ...)
function getBySlug(slug) {
  const product = db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE p.slug = ?
  `).get(slug);
  if (!product) return null;
  product.stats = db.prepare(
    'SELECT label, value FROM product_stats WHERE product_id = ? ORDER BY position'
  ).all(product.id);
  return product;
}

// Other products in the same category
function getRelated(product, limit = 3) {
  return db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE c.slug = ? AND p.id != ?
    ORDER BY p.id LIMIT ?
  `).all(product.category_slug, product.id, limit);
}

// Search by name, description or category
function search(term) {
  const like = `%${term}%`;
  return db.prepare(`
    SELECT ${PRODUCT_COLUMNS}
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ?
    ORDER BY c.id, p.id
  `).all(like, like, like);
}

module.exports = { getCategories, getCategory, getAll, getByCategory, getFeatured, getBySlug, getRelated, search };
