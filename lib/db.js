import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'chigilar_institution_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

let warnedOnce = false;

export async function query(sql, params) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (err) {
    if (!warnedOnce) {
      warnedOnce = true;
      console.warn('MySQL unavailable/unconfigured; using fallback mode:', err.code || err.message);
    }
    throw err;
  }
}

export default pool;