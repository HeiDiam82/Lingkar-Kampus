require('dotenv').config();
const { app } = require('./app');

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3000;

  const server = app.listen(PORT, () => {
    console.log(`LingkarKampus API berjalan di http://localhost:${PORT}`);
  });

  // Hindari idle keep-alive reset (ECONNRESET) saat klien seperti Postman memakai ulang koneksi
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66000;

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} sudah digunakan oleh proses lain.`);
    } else {
      console.error('Gagal menjalankan server:', err.message);
    }
    process.exit(1);
  });
}

module.exports = app;
