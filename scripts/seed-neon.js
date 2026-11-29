const fs = require('fs');
const path = require('path');
const { Pool } = require('@neondatabase/serverless');

function getDatabaseUrl() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (fs.existsSync(envPath)) {
    const envText = fs.readFileSync(envPath, 'utf8');
    const match = envText.match(/DATABASE_URL=["']?([^"'\r\n]+)["']?/);
    if (match) return match[1];
  }
  return process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_5XHgIZ9basoS@ep-withered-mode-bd4si475-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require';
}

async function main() {
  const connectionString = getDatabaseUrl();
  console.log('Connecting to Neon PostgreSQL Host:', connectionString.split('@')[1]?.split('/')[0]);
  
  const pool = new Pool({ connectionString });
  const sql = fs.readFileSync(path.join(__dirname, '..', 'lib', 'schema_pg.sql'), 'utf8');

  try {
    console.log('Running lib/schema_pg.sql against Neon database...');
    await pool.query(sql);
    console.log('PostgreSQL DDL & initial seed accounts executed successfully!');

    const res = await pool.query('SELECT username, role, campus, department FROM users ORDER BY id ASC;');
    console.log('\n=== Live Accounts in Neon PostgreSQL ===');
    console.table(res.rows);
  } catch (err) {
    console.error('Neon Setup Error:', err.message);
  } finally {
    await pool.end();
  }
}

main();