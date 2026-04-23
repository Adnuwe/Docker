const { pool } = require('../config/db');

async function findByUsername(username) {
  const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  return rows[0] || null;
}

async function createUser({ username, passwordHash, role = 'user' }) {
  const [result] = await pool.query(
    'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)',
    [username, passwordHash, role]
  );
  return result.insertId;
}

async function countUsers() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS count FROM users');
  return row.count;
}

module.exports = {
  findByUsername,
  createUser,
  countUsers
};
