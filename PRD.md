# Product Requirements Document (PRD) - LingkarKampus

| Informasi Proyek | Detail |
| :--- | :--- |
| **Nama Aplikasi** | LingkarKampus |
| **Judul Resmi TA** | LingkarKampus: Aplikasi Informasi Jasa Penunjang Perkuliahan dan Fasilitas Harian Anak Kos |
| **Mata Kuliah** | Praktikum Pemrograman Perangkat Bergerak (PPB) - Ganjil 2026 |
| **Platform** | Mobile Android (React Native - Expo) |
| **Rentang Pengerjaan** | 13 November 2026 – 24 November 2026 |
| **Jadwal Responsi** | 25 November 2026 – 28 November 2026 |

---

## 1. Latar Belakang & Urgensi
Mahasiswa perantauan sering mengalami kesulitan saat mencari layanan darurat akademik (seperti servis laptop mendadak, percetakan 24 jam) maupun layanan kebutuhan harian kos (seperti agen air galon/gas yang melayani antar sampai kamar, atau *laundry* kiloan antar-jemput). Banyak UMKM lokal di sekitar kawasan kampus belum terindeks dengan baik di Google Maps atau tidak mencantumkan informasi spesifik yang dibutuhkan mahasiswa (seperti tarif dasar, ketersediaan antar-jemput, dan kontak WhatsApp aktif).

**LingkarKampus** hadir sebagai direktori terkurasi yang memusatkan informasi jasa teknis perkuliahan dan kebutuhan harian kos dengan fitur akses cepat ke WhatsApp dan Google Maps.

---

## 2. Tujuan Produk (Objectives)
1. Memenuhi seluruh kriteria kelulusan Tugas Akhir Praktikum PPB Ganjil 2026 (API Mandiri, Bottom Navigation Bar, Minimal 5 Halaman, 2 Halaman List + Detail, dan 1 Halaman Profile/About).
2. Menyediakan informasi layanan sekitar kampus yang nyata (*real data*), transparan dari segi estimasi harga, dan dapat langsung dihubungi.
3. Menghasilkan aplikasi mobile berbentuk `.apk` yang siap digunakan oleh mahasiswa.

---

## 3. Arsitektur & Tech Stack
* **Frontend (Mobile):** React Native (Expo SDK), Expo Router (File-based routing), React Native Linking (Integrasi WhatsApp & Google Maps).
* **Backend (Web Service / Modul 1):** Node.js & Express.js (Di-deploy ke Vercel).
* **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`).
* **Deployment & Build:** Vercel (REST API), EAS Build / Expo Application Services (Build APK Android), GitHub (Source Code Repository).

---

## 4. Spesifikasi Halaman & Fitur (5 Halaman Utama)

Aplikasi menggunakan **Bottom Navigation Bar** dengan 3 Tab Utama dan 2 Halaman Detail Dinamis:

### A. Halaman 1: Katalog Jasa Teknis & Akademik (Tab 1 - List 1)
* Menampilkan daftar layanan penunjang kuliah (Servis Laptop/HP, Fotokopi/Print 24 Jam, Toko Alat Tulis).
* Setiap kartu item (*Card*) menampilkan: Foto tempat, Nama Tempat, Kategori, Jam Buka, dan Estimasi Harga.
* Mendukung fitur *Pull-to-Refresh* dan filter/pencarian sederhana.
* **Aksi:** Klik item mengarahkan pengguna ke **Halaman 2 (Detail Jasa Teknis)**.

### B. Halaman 2: Detail Jasa Teknis & Akademik (Detail 1)
* Menampilkan informasi lengkap dari item yang dipilih pada Halaman 1 (Foto penuh, Nama, Kategori, Jam Buka, Estimasi Harga, Alamat Lengkap, dan Deskripsi Layanan).
* **Fitur Utama:**
  * Tombol **"Hubungi via WhatsApp"** (Membuka aplikasi WhatsApp dengan teks otomatis).
  * Tombol **"Buka di Google Maps"** (Membuka titik lokasi di aplikasi Google Maps).

### C. Halaman 3: Katalog Kebutuhan Harian Kos (Tab 2 - List 2)
* Menampilkan daftar layanan rutin anak kos (Laundry Kiloan, Agen Galon & Gas LPG, Bengkel/Tambal Ban, Katering Harian).
* Setiap kartu item (*Card*) menampilkan: Foto tempat, Nama Tempat, Kategori, Tarif Dasar, dan Badge Info Antar-Jemput.
* **Aksi:** Klik item mengarahkan pengguna ke **Halaman 4 (Detail Kebutuhan Harian)**.

### D. Halaman 4: Detail Kebutuhan Harian Kos (Detail 2)
* Menampilkan informasi lengkap dari item yang dipilih pada Halaman 3 (Foto penuh, Nama, Kategori, Tarif Dasar, Ketentuan Antar-Jemput, Jam Operasional, Alamat, dan Deskripsi Layanan).
* **Fitur Utama:**
  * Tombol **"Pesan / Chat WhatsApp"**.
  * Tombol **"Rute Google Maps"**.

### E. Halaman 5: Profile Pembuat & About Aplikasi (Tab 3)
* **Bagian About Aplikasi:** Logo aplikasi, versi, deskripsi singkat urgensi LingkarKampus, dan tombol **"Usulkan Tempat Baru"** (mengarah ke form/kontak untuk *crowdsourcing* data).
* **Bagian Profile Pengembang:** Foto praktikan, Nama Lengkap, NIM, Kelompok/Shift Praktikum, serta tautan ke GitHub dan kontak.

---

## 5. Spesifikasi API (Web Service)
Base URL: `https://lingkarkampus-api.vercel.app` (Contoh)

| Method | Endpoint | Deskripsi | Digunakan Pada |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/jasa-teknis` | Mengambil seluruh daftar jasa teknis & akademik | Halaman 1 (List 1) |
| `GET` | `/api/jasa-teknis/:id` | Mengambil detail 1 jasa teknis berdasarkan ID | Halaman 2 (Detail 1) |
| `POST` | `/api/jasa-teknis` | Menambahkan data jasa teknis baru ke database | Admin / Seeding Data |
| `GET` | `/api/kebutuhan-harian` | Mengambil seluruh daftar layanan kebutuhan harian kos | Halaman 3 (List 2) |
| `GET` | `/api/kebutuhan-harian/:id` | Mengambil detail 1 layanan harian berdasarkan ID | Halaman 4 (Detail 2) |
| `POST` | `/api/kebutuhan-harian` | Menambahkan data kebutuhan harian baru ke database | Admin / Seeding Data |

---

## 6. Struktur Folder Frontend (Expo Router)
```text
lingkarkampus-app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx           # Konfigurasi Bottom Navigation Bar
│   │   ├── index.tsx             # Halaman 1: List Jasa Teknis & Akademik
│   │   ├── kebutuhan-harian.tsx  # Halaman 3: List Kebutuhan Harian Kos
│   │   └── profile.tsx           # Halaman 5: Profile & About Aplikasi
│   ├── detail-teknis/
│   │   └── [id].tsx              # Halaman 2: Detail Jasa Teknis
│   ├── detail-harian/
│   │   └── [id].tsx              # Halaman 4: Detail Kebutuhan Harian
│   └── _layout.tsx               # Root Stack Navigator
├── components/                   # Komponen reusable (CardItem, Loading, ErrorState)
├── constants/                    # Konfigurasi warna, URL API
└── package.json
```

