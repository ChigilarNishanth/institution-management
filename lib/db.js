import { Pool, neonConfig } from '@neondatabase/serverless';
import mysql from 'mysql2/promise';

// Global connection caches for Next.js serverless functions
let pgPool = null;
let mysqlPool = null;

export async function query(sql, params = []) {
  // 1. Cloud Serverless PostgreSQL (Neon / Supabase)
  if (process.env.DATABASE_URL) {
    if (!pgPool) {
      pgPool = new Pool({ connectionString: process.env.DATABASE_URL });
    }
    // Convert MySQL '?' placeholders to PostgreSQL '$1, $2, ...'
    let paramIndex = 1;
    const pgSql = sql.replace(/\?/g, () => `$${paramIndex++}`);
    const res = await pgPool.query(pgSql, params);
    return res.rows;
  }

  // 2. Local MySQL Fallback
  if (!mysqlPool) {
    mysqlPool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'chigilar_institution_db',
      waitForConnections: true,
      connectionLimit: 10
    });
  }
  const [rows] = await mysqlPool.execute(sql, params);
  return rows;
}