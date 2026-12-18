-- Manas Protein database schema (SQLite)
-- db/database.js runs this file every time the server starts.
-- "IF NOT EXISTS" means it only creates what is missing.

PRAGMA foreign_keys = ON;

-- People who signed up
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT    NOT NULL,              -- bcrypt hash, never the real password
  created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Bars, Powders, Drinks, Essentials
CREATE TABLE IF NOT EXISTS categories (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT    NOT NULL UNIQUE,                -- used in the URL: /shop/bars
  name TEXT    NOT NULL
);

-- Everything the store sells
CREATE TABLE IF NOT EXISTS products (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT    NOT NULL UNIQUE,         -- used in the URL: /products/salted-caramel-bar
  name        TEXT    NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  price       REAL    NOT NULL,
  size        TEXT,
  description TEXT,
  image       TEXT
);

-- The numbers on each product page (protein, calories, ...)
CREATE TABLE IF NOT EXISTS product_stats (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  label      TEXT    NOT NULL,
  value      TEXT    NOT NULL,
  position   INTEGER NOT NULL DEFAULT 0
);

-- Each user's cart. One row per product per user.
CREATE TABLE IF NOT EXISTS cart_items (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL CHECK (quantity > 0),
  added_at   TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, product_id)
);

-- Placed orders (mock payment, only the last 4 card digits are kept)
CREATE TABLE IF NOT EXISTS orders (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id),
  full_name  TEXT    NOT NULL,
  address    TEXT    NOT NULL,
  city       TEXT    NOT NULL,
  zip        TEXT    NOT NULL,
  card_last4 TEXT,
  subtotal   REAL    NOT NULL,
  shipping   REAL    NOT NULL,
  total      REAL    NOT NULL,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- The products inside each order, with the price paid at the time
CREATE TABLE IF NOT EXISTS order_items (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL,
  price      REAL    NOT NULL
);

-- Shortcut for checking carts in the SQLite shell:
--   SELECT * FROM cart_view WHERE username = 'Nina';
CREATE VIEW IF NOT EXISTS cart_view AS
SELECT u.username,
       p.name                 AS product,
       c.quantity,
       p.price,
       c.quantity * p.price   AS line_total
FROM cart_items c
JOIN users    u ON u.id = c.user_id
JOIN products p ON p.id = c.product_id;
