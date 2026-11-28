# Spesifikasi Database & Kontrak API - LingkarKampus

Dokumen ini menjadi acuan tunggal (*single source of truth*) untuk skema tabel PostgreSQL di **Neon.tech**, implementasi endpoint **Express.js** (`lingkarkampus-api`), dan tipe data di **React Native Expo** (`lingkarkampus-app`).

---

## 1. Skema Database PostgreSQL (Neon)

Jalankan query berikut di **SQL Editor Neon** untuk membuat kedua tabel utama:

```sql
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

-- Tabel 3: Pengguna (Autentikasi Login & Register)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,           -- Format scrypt: '<salt>:<hash>'
  kampus_jurusan VARCHAR(150) NOT NULL DEFAULT '',
  area_kos VARCHAR(150) NOT NULL DEFAULT '',
  no_hp VARCHAR(30) NOT NULL DEFAULT '',
  role VARCHAR(30) NOT NULL DEFAULT 'mahasiswa',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Catatan Format Data
* **`no_wa`**: Gunakan awalan `62` (contoh: `6281234567890`) agar kompatibel dengan tautan `https://wa.me/6281234567890?text=...` di `Linking.openURL`.
* **`maps_url`**: Gunakan link pendek Google Maps (`https://maps.app.goo.gl/...`) atau URL pencarian koordinat (`https://www.google.com/maps/search/?api=1&query=...`).
* **`foto_url`**: Gunakan URL gambar publik HTTPS yang stabil agar dapat dimuat langsung oleh komponen `<Image>` di React Native.

---

## 2. Kontrak API (REST Web Service)

* **Base URL (Produksi Vercel):** `https://lingkarkampus-api.vercel.app` *(sesuaikan dengan domain deploy Anda)*
* **Content-Type:** `application/json`

### A. Jasa Teknis & Akademik

#### 1. `GET /api/jasa-teknis`
Mengambil seluruh daftar jasa teknis & akademik (digunakan di **Halaman 1**). Mendukung query opsional `?search=` atau `?kategori=` untuk pencarian/filter.

* **Response `200 OK`:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama_tempat": "Dokter Laptop Kampus",
      "kategori": "Servis Laptop/HP",
      "foto_url": "https://example.com/images/dokter-laptop.jpg",
      "jam_buka": "09.00 - 21.00 WIB",
      "estimasi_harga": "Rp 50.000 - Rp 300.000",
      "alamat": "Jl. Banjarsari No. 12, Tembalang",
      "deskripsi": "Melayani instal ulang, ganti thermal paste, upgrade SSD/RAM, dan servis hardware ringan.",
      "no_wa": "6281234567890",
      "maps_url": "https://maps.app.goo.gl/contoh1",
      "created_at": "2026-11-14T10:00:00.000Z"
    }
  ]
}
```

#### 2. `GET /api/jasa-teknis/:id`
Mengambil detail 1 jasa teknis berdasarkan `id` (digunakan di **Halaman 2**).

* **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nama_tempat": "Dokter Laptop Kampus",
    "kategori": "Servis Laptop/HP",
    "foto_url": "https://example.com/images/dokter-laptop.jpg",
    "jam_buka": "09.00 - 21.00 WIB",
    "estimasi_harga": "Rp 50.000 - Rp 300.000",
    "alamat": "Jl. Banjarsari No. 12, Tembalang",
    "deskripsi": "Melayani instal ulang, ganti thermal paste, upgrade SSD/RAM, dan servis hardware ringan.",
    "no_wa": "6281234567890",
    "maps_url": "https://maps.app.goo.gl/contoh1",
    "created_at": "2026-11-14T10:00:00.000Z"
  }
}
```
* **Response `404 Not Found`:**
```json
{
  "success": false,
  "message": "Data jasa teknis tidak ditemukan"
}
```

#### 3. `POST /api/jasa-teknis`
Menambahkan data jasa teknis baru ke database (untuk admin / seeding).

* **Request Body:**
```json
{
  "nama_tempat": "Print 24 Jam Express",
  "kategori": "Fotokopi/Print 24 Jam",
  "foto_url": "https://example.com/images/print-24.jpg",
  "jam_buka": "24 Jam",
  "estimasi_harga": "Rp 500 - Rp 2.000 / lembar",
  "alamat": "Jl. Gondang Raya No. 5, Tembalang",
  "deskripsi": "Cetak tugas, skripsi, jilid softcover/hardcover, buka 24 jam penuh.",
  "no_wa": "6289876543210",
  "maps_url": "https://maps.app.goo.gl/contoh2"
}
```
* **Response `201 Created`:** mengembalikan `{ "success": true, "data": { ... } }`.

---

### B. Kebutuhan Harian Kos

#### 1. `GET /api/kebutuhan-harian`
Mengambil seluruh daftar layanan kebutuhan harian kos (digunakan di **Halaman 3**).

* **Response `200 OK`:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama_tempat": "Laundry Kilat Anak Kos",
      "kategori": "Laundry Kiloan",
      "foto_url": "https://example.com/images/laundry-kilat.jpg",
      "tarif_dasar": "Rp 6.000 / kg",
      "antar_jemput": true,
      "ketentuan_antar_jemput": "Gratis antar-jemput radius 1.5 km, minimal 3 kg",
      "jam_operasional": "07.00 - 21.00 WIB",
      "alamat": "Jl. Mulawarman Selatan No. 8",
      "deskripsi": "Cuci kering setrika rapi, tersedia paket reguler 2 hari dan ekspres 6 jam.",
      "no_wa": "6281122334455",
      "maps_url": "https://maps.app.goo.gl/contoh3",
      "created_at": "2026-11-14T10:00:00.000Z"
    }
  ]
}
```

#### 2. `GET /api/kebutuhan-harian/:id`
Mengambil detail 1 layanan harian berdasarkan `id` (digunakan di **Halaman 4**).

* **Response `200 OK`:** `{ "success": true, "data": { ... } }`
* **Response `404 Not Found`:** `{ "success": false, "message": "Data kebutuhan harian tidak ditemukan" }`

#### 3. `POST /api/kebutuhan-harian`
Menambahkan data kebutuhan harian baru ke database (untuk admin / seeding).

* **Request Body:**
```json
{
  "nama_tempat": "Agen Galon & Gas Berkah",
  "kategori": "Agen Galon & Gas LPG",
  "foto_url": "https://example.com/images/agen-galon.jpg",
  "tarif_dasar": "Rp 19.000 / galon",
  "antar_jemput": true,
  "ketentuan_antar_jemput": "Antar sampai kamar kos tanpa biaya tambahan",
  "jam_operasional": "06.30 - 22.00 WIB",
  "alamat": "Jl. Sirojudin No. 20",
  "deskripsi": "Menyediakan air galon isi ulang, Aqua/Le Minerale asli, dan tabung gas LPG 3 kg / 12 kg.",
  "no_wa": "6285566778899",
  "maps_url": "https://maps.app.goo.gl/contoh4"
}
```
* **Response `201 Created`:** mengembalikan `{ "success": true, "data": { ... } }`.

---

### C. Autentikasi Pengguna

#### 1. `POST /api/auth/login`
Autentikasi pengguna menggunakan email dan password.
* **Request Body:** `{ "email": "mahasiswa@undip.ac.id", "password": "..." }`
* **Response `200 OK`:** `{ "success": true, "data": { "token": "<hmac-token>", "user": { "id": 1, "nama": "...", "email": "...", "kampus_jurusan": "...", "area_kos": "...", "no_hp": "...", "role": "mahasiswa", "created_at": "..." } } }`
* **Response `400 Bad Request`** (email/password kosong) atau **`401 Unauthorized`** (kredensial salah).

#### 2. `POST /api/auth/register`
Mendaftarkan akun pengguna baru (password minimal 6 karakter, email unik).
* **Request Body:** `{ "nama": "...", "email": "...", "password": "...", "kampus_jurusan": "...", "area_kos": "...", "no_hp": "..." }`
* **Response `201 Created`:** `{ "success": true, "data": { "token": "<hmac-token>", "user": { ... } } }`
* **Response `400 Bad Request`** (field tidak valid) atau **`409 Conflict`** (email sudah terdaftar).

#### 3. `GET /api/auth/me`
Memverifikasi token sesi aktif.
* **Header:** `Authorization: Bearer <hmac-token>`
* **Response `200 OK`:** `{ "success": true, "data": { "user": { ... } } }`
* **Response `401 Unauthorized`** (token tidak ada/kedaluwarsa/tidak valid).

---

### D. Format Error Umum

* **`400 Bad Request`** (field wajib kosong pada `POST`):
```json
{
  "success": false,
  "message": "Field wajib belum lengkap"
}
```
* **`500 Internal Server Error`**:
```json
{
  "success": false,
  "message": "Terjadi kesalahan pada server"
}
```

---

## 3. Referensi Interface TypeScript (Frontend Expo)

Dapat disimpan di `constants/types.ts` pada project `lingkarkampus-app`:

```typescript
export interface JasaTeknis {
  id: number;
  nama_tempat: string;
  kategori: string;
  foto_url: string;
  jam_buka: string;
  estimasi_harga: string;
  alamat: string;
  deskripsi: string;
  no_wa: string;
  maps_url: string;
  created_at: string;
}

export interface KebutuhanHarian {
  id: number;
  nama_tempat: string;
  kategori: string;
  foto_url: string;
  tarif_dasar: string;
  antar_jemput: boolean;
  ketentuan_antar_jemput: string | null;
  jam_operasional: string;
  alamat: string;
  deskripsi: string;
  no_wa: string;
  maps_url: string;
  created_at: string;
}
```

