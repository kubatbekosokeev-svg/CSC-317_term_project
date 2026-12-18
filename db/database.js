// Opens the SQLite database file (db/manas.db), creates the tables,
// and fills in the products the first time.
// Uses node:sqlite, the SQLite driver built into Node.js 22.5 and newer.

const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const seed = require('../data/products');

const DB_PATH = path.join(__dirname, 'manas.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON;');
db.exec(fs.readFileSync(SCHEMA_PATH, 'utf8'));

// Run several queries as one unit: all of them happen, or none do.
function transaction(work) {
  db.exec('BEGIN');
  try {
    const result = work();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

// Copy the categories and products from data/products.js into the database,
// but only if the products table is empty.
function seedIfEmpty() {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM products').get();
  if (count > 0) return;

  const insertCategory = db.prepare('INSERT INTO categories (slug, name) VALUES (?, ?)');
  const insertProduct = db.prepare(
    `INSERT INTO products (slug, name, category_id, price, size, description, image)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const insertStat = db.prepare(
    'INSERT INTO product_stats (product_id, label, value, position) VALUES (?, ?, ?, ?)'
  );

  transaction(() => {
    const categoryIds = {};
    for (const c of seed.categories) {
      categoryIds[c.slug] = insertCategory.run(c.slug, c.name).lastInsertRowid;
    }
    for (const p of seed.products) {
      const productId = insertProduct.run(
        p.slug, p.name, categoryIds[p.category], p.price, p.size, p.description, p.image
      ).lastInsertRowid;
      p.stats.forEach(([label, value], i) => insertStat.run(productId, label, value, i));
    }
  });

  console.log(`Database created at ${DB_PATH} with ${seed.products.length} products.`);
}

seedIfEmpty();

module.exports = { db, transaction, DB_PATH };
