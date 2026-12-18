// All SQL queries about users. Passwords are stored as bcrypt hashes.

const bcrypt = require('bcryptjs');
const { db } = require('../db/database');

function findById(id) {
  return db.prepare('SELECT id, username, created_at FROM users WHERE id = ?').get(id);
}

function findByUsername(username) {
  return db.prepare('SELECT * FROM users WHERE username = ?').get(username);
}

function create(username, password) {
  const hash = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run(username, hash);
  return findById(result.lastInsertRowid);
}

// Returns the user if the username and password match, otherwise null
function checkLogin(username, password) {
  const user = findByUsername(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) return null;
  return findById(user.id);
}

module.exports = { findById, findByUsername, create, checkLogin };
