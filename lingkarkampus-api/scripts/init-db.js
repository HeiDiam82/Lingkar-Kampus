require('dotenv').config();
const { getSql } = require('../src/db');

async function initDatabase() {
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS jasa_teknis (
      id SERIAL PRIMARY KEY,
      nama_tempat VARCHAR(150) NOT NULL,
      kategori VARCHAR(80) NOT NULL,
      foto_url TEXT NOT NULL,
      jam_buka VARCHAR(80) NOT NULL,
      estimasi_harga VARCHAR(100) NOT NULL,
      alamat TEXT NOT NULL,
      deskripsi TEXT NOT NULL,
      no_wa VARCHAR(20) NOT NULL,
      maps_url TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS kebutuhan_harian (
      id SERIAL PRIMARY KEY,
      nama_tempat VARCHAR(150) NOT NULL,
      kategori VARCHAR(80) NOT NULL,
      foto_url TEXT NOT NULL,
      tarif_dasar VARCHAR(100) NOT NULL,
      antar_jemput BOOLEAN NOT NULL DEFAULT FALSE,
      ketentuan_antar_jemput TEXT,
      jam_operasional VARCHAR(80) NOT NULL,
      alamat TEXT NOT NULL,
      deskripsi TEXT NOT NULL,
      no_wa VARCHAR(20) NOT NULL,
      maps_url TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  console.log('Tabel jasa_teknis dan kebutuhan_harian berhasil diinisialisasi.');
}

initDatabase().catch((err) => {
  console.error('Gagal menginisialisasi database:', err.message);
  process.exit(1);
});
