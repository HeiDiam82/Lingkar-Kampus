-- Tabel 1: Jasa Teknis & Akademik (Halaman 1 & 2)
CREATE TABLE IF NOT EXISTS jasa_teknis (
  id SERIAL PRIMARY KEY,
  nama_tempat VARCHAR(150) NOT NULL,
  kategori VARCHAR(80) NOT NULL,         -- Contoh: 'Servis Laptop/HP', 'Fotokopi/Print 24 Jam', 'Toko Alat Tulis'
  foto_url TEXT NOT NULL,
  jam_buka VARCHAR(80) NOT NULL,         -- Contoh: '08.00 - 21.00 WIB' atau '24 Jam'
  estimasi_harga VARCHAR(100) NOT NULL,  -- Contoh: 'Rp 50.000 - Rp 250.000'
  alamat TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  no_wa VARCHAR(20) NOT NULL,            -- Format wajib '628...' tanpa '+' atau spasi
  maps_url TEXT NOT NULL,                -- Link Google Maps lokasi
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel 2: Kebutuhan Harian Kos (Halaman 3 & 4)
CREATE TABLE IF NOT EXISTS kebutuhan_harian (
  id SERIAL PRIMARY KEY,
  nama_tempat VARCHAR(150) NOT NULL,
  kategori VARCHAR(80) NOT NULL,         -- Contoh: 'Laundry Kiloan', 'Agen Galon & Gas', 'Bengkel/Tambal Ban', 'Katering Harian'
  foto_url TEXT NOT NULL,
  tarif_dasar VARCHAR(100) NOT NULL,     -- Contoh: 'Rp 6.000 / kg' atau 'Rp 18.000 / galon'
  antar_jemput BOOLEAN NOT NULL DEFAULT FALSE,
  ketentuan_antar_jemput TEXT,           -- Contoh: 'Gratis antar radius 1 km, minimal 3 kg'
  jam_operasional VARCHAR(80) NOT NULL,  -- Contoh: '07.00 - 21.00 WIB'
  alamat TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  no_wa VARCHAR(20) NOT NULL,            -- Format wajib '628...' tanpa '+' atau spasi
  maps_url TEXT NOT NULL,                -- Link Google Maps lokasi
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel 3: Users (Autentikasi Login & Register)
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
);
