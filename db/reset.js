// npm run reset-db
// Deletes the database file and creates a fresh one with only the products.
// All users, carts and orders are removed. Stop the server before running this.

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'manas.db');

for (const file of [DB_PATH, `${DB_PATH}-journal`, `${DB_PATH}-wal`, `${DB_PATH}-shm`]) {
  if (fs.existsSync(file)) fs.rmSync(file);
}

require('./database'); // recreates the tables and products
console.log('Database reset.');
