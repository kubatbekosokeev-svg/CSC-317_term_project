// All SQL queries about the cart. Each user's cart is saved in the
// cart_items table, so it is still there after logging out and back in.

const { db } = require('../db/database');

const MAX_QTY = 20;

function getItems(userId) {
  const items = db.prepare(`
    SELECT c.quantity, p.id AS product_id, p.slug, p.name, p.price, p.size, p.image,
           c.quantity * p.price AS line_total
    FROM cart_items c JOIN products p ON p.id = c.product_id
    WHERE c.user_id = ?
    ORDER BY c.added_at, c.id
  `).all(userId);
  const subtotal = items.reduce((sum, item) => sum + item.line_total, 0);
  const shipping = subtotal === 0 || subtotal >= 60 ? 0 : 6;
  return { items, subtotal, shipping, total: subtotal + shipping };
}

function count(userId) {
  const row = db.prepare('SELECT COALESCE(SUM(quantity), 0) AS n FROM cart_items WHERE user_id = ?').get(userId);
  return row.n;
}

// Adds a product, or increases the quantity if it is already in the cart
function add(userId, productId, quantity) {
  db.prepare(`
    INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
    ON CONFLICT (user_id, product_id)
    DO UPDATE SET quantity = MIN(quantity + excluded.quantity, ${MAX_QTY})
  `).run(userId, productId, Math.min(quantity, MAX_QTY));
}

function setQuantity(userId, productId, quantity) {
  if (quantity <= 0) return remove(userId, productId);
  db.prepare('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?')
    .run(Math.min(quantity, MAX_QTY), userId, productId);
}

function remove(userId, productId) {
  db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(userId, productId);
}

function clear(userId) {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(userId);
}

module.exports = { getItems, count, add, setQuantity, remove, clear, MAX_QTY };
