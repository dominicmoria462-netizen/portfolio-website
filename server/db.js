const mysql = require('mysql2/promise');
require('dotenv').config();

const required = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_NAME'];
const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.error('[db] Missing env vars:', missing.join(', '));
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || undefined,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Validate connection on startup (helps surface env / connectivity issues early)
pool.query('SELECT 1')
  .then(() => console.log('[db] Connected to MySQL'))
  .catch((err) => {
    console.error('[db] MySQL connection failed:', err?.message || err);
  });

module.exports = pool;


