const fs = require('fs');
const path = require('path');

const mysql = require('mysql2/promise');
require('dotenv').config();

async function init() {
  const {
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD,
    DB_NAME
  } = process.env;

  if (!DB_HOST || !DB_PORT || !DB_USER || !DB_NAME) {
    const missing = [
      !DB_HOST ? 'DB_HOST' : null,
      !DB_PORT ? 'DB_PORT' : null,
      !DB_USER ? 'DB_USER' : null,
      !DB_NAME ? 'DB_NAME' : null
    ].filter(Boolean);
    throw new Error(`Missing required DB env vars (${missing.join(', ')}). Create server/.env from server/.env.example`);
  }


  // Connect without specifying database first (so we can create it)
  const adminConn = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD || ''
  });

  await adminConn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await adminConn.end();

  // Load schema SQL and run it
  const sqlPath = path.join(__dirname, '..', 'database', 'portfolio.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  // Create a connection to the target database and apply the SQL
  const conn = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD || '',
    database: DB_NAME,
    multipleStatements: true
  });

  // portfolio.sql uses multiple statements
  await conn.query(sql);
  await conn.end();

  console.log('✅ MySQL schema initialized (portfolio database).');
}

init()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Failed to init DB:', err);
    process.exit(1);
  });

