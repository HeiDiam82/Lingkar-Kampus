const express = require('express');
const cors = require('cors');
const { getSql: defaultGetSql } = require('./db');
const { createAuthRouter } = require('./routes/auth');
const { createJasaTeknisRouter } = require('./routes/jasaTeknis');
const { createKebutuhanHarianRouter } = require('./routes/kebutuhanHarian');

/**
 * Membuat instance aplikasi Express dengan dependency injection opsional untuk pengujian.
 */
function createApp(options = {}) {
  const resolveSql = options.getSql || defaultGetSql;
  const app = express();

  app.use(cors());
  app.use(express.json());

  const shouldLogRequests =
    !options.disableRequestLog && process.env.NODE_ENV !== 'test';

  if (shouldLogRequests) {
    app.use((req, res, next) => {
      const startedAt = Date.now();
      res.on('finish', () => {
        const durationMs = Date.now() - startedAt;
        console.log(`[${req.method}] ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`);
      });
      next();
    });
  }

  app.get('/', (req, res) => {
    return res.status(200).json({
      success: true,
      message: 'LingkarKampus API is running',
      endpoints: [
        '/api/health',
        '/api/auth/login',
        '/api/auth/register',
        '/api/auth/me',
        '/api/jasa-teknis',
        '/api/kebutuhan-harian',
      ],
    });
  });

  app.get('/api/health', async (req, res) => {
    try {
      const sql = resolveSql();
      await sql`SELECT 1 AS ok`;
      return res.status(200).json({
        success: true,
        status: 'ok',
        database: 'connected',
      });
    } catch (err) {
      return res.status(503).json({
        success: false,
        status: 'error',
        database: 'disconnected',
        message: err.message || 'Database tidak dapat dijangkau',
      });
    }
  });

  app.use('/api/auth', createAuthRouter(resolveSql));
  app.use('/api/jasa-teknis', createJasaTeknisRouter(resolveSql));
  app.use('/api/kebutuhan-harian', createKebutuhanHarianRouter(resolveSql));

  app.use((req, res) => {
    return res.status(404).json({
      success: false,
      message: 'Endpoint tidak ditemukan',
    });
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({
        success: false,
        message: 'Format JSON pada request body tidak valid',
      });
    }

    console.error('[API Error]', err);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
    });
  });

  return app;
}

const app = createApp();

module.exports = { createApp, app };
