const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    multipleStatements: true
  });
  try {
    await connection.query(fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8'));
    await connection.query(fs.readFileSync(path.join(__dirname, '../database/seed.sql'), 'utf8'));
    process.stdout.write('Database schema and seed data loaded successfully.\n');
  } finally {
    await connection.end();
  }
}
main().catch(error => { console.error('Database setup failed:', error); process.exitCode = 1; });
