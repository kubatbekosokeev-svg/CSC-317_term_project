// All SQL queries about orders.

const { db, transaction } = require('../db/database');
const cart = require('./cart');

// Turns the user's cart into an order, then empties the cart.
// Runs as one transaction so an order is never half saved.
function placeOrder(userId, shipping) {
  const current = cart.getItems(userId);
  if (current.items.length === 0) return null;

  return transaction(() => {
    const orderId = db.prepare(`
      INSERT INTO orders (user_id, full_name, address, city, zip, card_last4, subtotal, shipping, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      userId, shipping.fullName, shipping.address, shipping.city, shipping.zip, shipping.cardLast4,
      current.subtotal, current.shipping, current.total
    ).lastInsertRowid;

    const insertItem = db.prepare(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)'
    );
    for (const item of current.items) {
      insertItem.run(orderId, item.product_id, item.quantity, item.price);
    }

    cart.clear(userId);
    return orderId;
  });
}

function getItems(orderId) {
  return db.prepare(`
    SELECT oi.quantity, oi.price, oi.quantity * oi.price AS line_total, p.name, p.slug
    FROM order_items oi JOIN products p ON p.id = oi.product_id
    WHERE oi.order_id = ?
    ORDER BY oi.id
  `).all(orderId);
}

// One order, only if it belongs to this user
function getForUser(orderId, userId) {
  const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(orderId, userId);
  if (!order) return null;
  order.items = getItems(order.id);
  return order;
}

function listForUser(userId) {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC').all(userId);
  for (const order of orders) order.items = getItems(order.id);
  return orders;
}

module.exports = { placeOrder, getForUser, listForUser };
