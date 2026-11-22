const { neon } = require('@neondatabase/serverless');

let cachedUrl = null;
let cachedSql = null;

/**
 * Mengembalikan client query Neon PostgreSQL secara lazy.
 * Melempar error jika DATABASE_URL belum dikonfigurasi.
 */
function getSql() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || String(connectionString).trim() === '') {
    const err = new Error('DATABASE_URL belum dikonfigurasi');
    err.statusCode = 500;
    throw err;
  }

  if (cachedSql && cachedUrl === connectionString) {
    return cachedSql;
  }

  cachedUrl = connectionString;
  cachedSql = neon(connectionString);
  return cachedSql;
}

module.exports = { getSql };
