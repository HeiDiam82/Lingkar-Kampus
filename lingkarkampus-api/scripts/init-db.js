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

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      nama VARCHAR(120) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      kampus_jurusan VARCHAR(150) NOT NULL DEFAULT 'Mahasiswa UNDIP',
      area_kos VARCHAR(200) NOT NULL DEFAULT 'Tembalang, Semarang',
      no_hp VARCHAR(20) DEFAULT '',
      role VARCHAR(30) NOT NULL DEFAULT 'mahasiswa',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  console.log('Tabel jasa_teknis, kebutuhan_harian, dan users berhasil diinisialisasi.');
}

initDatabase().catch((err) => {
  console.error('Gagal menginisialisasi database:', err.message);
  process.exit(1);
});
