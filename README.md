# LingkarKampus

**LingkarKampus: Aplikasi Informasi Jasa Penunjang Perkuliahan dan Fasilitas Harian Anak Kos**  
Tugas Akhir Praktikum Pemrograman Perangkat Bergerak (PPB) - Ganjil 2026

---

## Tentang Aplikasi

**LingkarKampus** adalah aplikasi mobile Android berbasis **React Native (Expo)** yang memusatkan informasi layanan darurat akademik (servis laptop/HP, percetakan 24 jam, toko alat tulis) dan kebutuhan harian anak kos (laundry kiloan, agen galon & gas LPG, bengkel, katering harian) di sekitar kawasan kampus, lengkap dengan akses cepat ke **WhatsApp** dan **Google Maps**.

---

## Arsitektur & Tech Stack

* **Frontend (Mobile):** React Native (Expo SDK), Expo Router (File-based routing), React Native `Linking`
* **Backend (REST API):** Node.js & Express.js (Deploy di Vercel)
* **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`)
* **Build & Distribusi:** EAS Build (`.apk` Android)

---

## Struktur Proyek & Dokumentasi

* [PRD.md](./PRD.md) — Product Requirements Document (latar belakang, spesifikasi 5 halaman, arsitektur).
* [TASK.md](./TASK.md) — Daftar tugas dan jadwal pengerjaan (Fase 1 – Fase 6).
* [FEATURES.md](./FEATURES.md) — Daftar fitur, status progres per fitur, kriteria penerimaan, dan riwayat perubahan (changelog).
* [DATABASE_API.md](./DATABASE_API.md) — Skema database PostgreSQL, kontrak REST API, dan tipe data TypeScript.
* [seed.sql](./seed.sql) — Template query `INSERT` untuk mengisi data awal di Neon SQL Editor.

```text
LingkarKampus/
├── lingkarkampus-api/    # Backend Express.js (Vercel + Neon PostgreSQL)
└── lingkarkampus-app/    # Frontend React Native (Expo Router)
```

---

## Cara Menjalankan Secara Lokal

### 1. Backend (`lingkarkampus-api`)
```bash
cd lingkarkampus-api
npm install
```
Buat file `.env` pada folder `lingkarkampus-api`:
```env
DATABASE_URL=postgresql://<user>:<password>@<host>/<dbname>?sslmode=require
PORT=3000
```
Jalankan server pengembangan:
```bash
npm run dev
```

### 2. Frontend (`lingkarkampus-app`)
```bash
cd lingkarkampus-app
npm install
```
Pastikan Base URL API pada `constants/api.ts` mengarah ke URL Vercel atau server lokal Anda, lalu jalankan Expo:
```bash
npx expo start
```

---

## Ringkasan Endpoint API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/jasa-teknis` | Daftar seluruh jasa teknis & akademik |
| `GET` | `/api/jasa-teknis/:id` | Detail 1 jasa teknis berdasarkan ID |
| `POST` | `/api/jasa-teknis` | Menambahkan data jasa teknis baru |
| `GET` | `/api/kebutuhan-harian` | Daftar seluruh kebutuhan harian kos |
| `GET` | `/api/kebutuhan-harian/:id` | Detail 1 kebutuhan harian berdasarkan ID |
| `POST` | `/api/kebutuhan-harian` | Menambahkan data kebutuhan harian baru |

Detail payload dan format respons tersedia di [DATABASE_API.md](./DATABASE_API.md).

---

## Build APK (EAS Build)

```bash
cd lingkarkampus-app
npx eas-cli build:configure
eas build -p android --profile preview
```

---

## Screenshot & Unduh APK *(Diisi pada Fase 5)*

* **Link Unduh APK:** `<tambahkan-link-eas-build-atau-drive-di-sini>`
* **Screenshot Aplikasi:** `<tambahkan-gambar-di-sini>`

---

## Pengembang *(Lengkapi Sesuai Data Praktikan)*

* **Nama:** `<Nama Lengkap>`
* **NIM:** `<NIM>`
* **Kelompok / Shift:** `<Kelompok / Shift Praktikum>`
* **GitHub:** `<Link Profil / Repositori GitHub>`

