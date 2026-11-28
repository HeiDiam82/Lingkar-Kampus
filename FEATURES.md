# Daftar & Tracking Fitur - LingkarKampus

Dokumen ini berfungsi sebagai *living tracker* untuk setiap fitur **LingkarKampus** yang mengacu pada [PRD.md](./PRD.md), [TASK.md](./TASK.md), dan [DATABASE_API.md](./DATABASE_API.md).

---

## Panduan Pembaruan (Update Workflow)

Setiap kali ada fitur yang mulai dikerjakan, selesai dibuat, direvisi (misalnya setelah asistensi), atau ditambah fitur baru, **wajib memperbarui 3 bagian di dokumen ini**:

1. **Tabel Tracking Fitur:** Ubah kolom `Status`, isi kolom `Terakhir Update` (`YYYY-MM-DD`), dan tambahkan catatan singkat di kolom `Catatan` (misalnya info revisi atau kendala).
2. **Detail & Kriteria Penerimaan Fitur:** Centang (`[x]`) poin kriteria penerimaan yang sudah terpenuhi dan teruji.
3. **Riwayat Perubahan (Changelog):** Tambahkan baris baru di bagian paling atas tabel Changelog dengan tanggal, ID fitur, tipe perubahan (`Added` / `Changed` / `Fixed` / `Removed`), ringkasan, serta file/komponen terkait.

### Legenda Status
* **`Planned`** — Fitur sudah terdaftar di PRD/spesifikasi dan belum mulai dikerjakan.
* **`In Progress`** — Fitur sedang dalam tahap implementasi atau integrasi.
* **`Done`** — Fitur selesai diimplementasikan dan telah lulus uji kriteria penerimaan.
* **`Updated`** — Fitur yang sebelumnya `Done` mengalami revisi/penambahan fungsi (catat detailnya di Changelog).
* **`Blocked`** — Pengerjaan fitur tertahan kendala teknis/dependensi (jelaskan di kolom `Catatan`).

---

## 1. Tabel Tracking Fitur (`F-01` – `F-24`)

| ID | Nama Fitur | Area / Halaman | Target File / Endpoint | Status | Terakhir Update | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **F-01** | Bottom Navigation Bar (3 Tab) & Root Stack Navigator | Navigasi & Fondasi Mobile | `app/(tabs)/_layout.tsx`, `app/_layout.tsx` | `Done` | 2026-11-22 | 3 Tab (*Jasa Teknis*, *Kebutuhan Kos*, *Profile*) via `expo-router/js-tabs` + `Ionicons`; `tsc` & bundle lulus |
| **F-02** | Konfigurasi API Base URL & Tipe Data TypeScript | Navigasi & Fondasi Mobile | `constants/api.ts`, `constants/types.ts` | `Done` | 2026-11-22 | `API_BASE_URL` adaptif (`EXPO_PUBLIC_API_URL`/dev IP/Vercel) & interface `JasaTeknis` + `KebutuhanHarian` siap |
| **F-03** | Reusable UI Components & State Handling | Navigasi & Fondasi Mobile | `components/` (`CardItem`, `LoadingState`, `ErrorState`, `EmptyState`, `SearchFilterBar`) | `Done` | 2026-11-22 | Seluruh komponen UI, loading, offline error + retry, empty state, & filter selesai; `tsc` & bundle lulus |
| **F-04** | Daftar Katalog Jasa Teknis & Akademik | Halaman 1 (Tab 1 - List 1) | `app/(tabs)/index.tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-05** | Pencarian & Filter Kategori Jasa Teknis | Halaman 1 (Tab 1 - List 1) | `app/(tabs)/index.tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-06** | Pull-to-Refresh Katalog Jasa Teknis | Halaman 1 (Tab 1 - List 1) | `app/(tabs)/index.tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-07** | Tampilan Detail Jasa Teknis Dinamis | Halaman 2 (Detail 1) | `app/detail-teknis/[id].tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-08** | Tombol "Hubungi via WhatsApp" (Jasa Teknis) | Halaman 2 (Detail 1) | `app/detail-teknis/[id].tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-09** | Tombol "Buka di Google Maps" (Jasa Teknis) | Halaman 2 (Detail 1) | `app/detail-teknis/[id].tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-10** | Daftar Katalog Kebutuhan Harian Kos | Halaman 3 (Tab 2 - List 2) | `app/(tabs)/kebutuhan-harian.tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-11** | Pencarian/Filter & Pull-to-Refresh Kebutuhan Harian | Halaman 3 (Tab 2 - List 2) | `app/(tabs)/kebutuhan-harian.tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-12** | Tampilan Detail Kebutuhan Harian Dinamis | Halaman 4 (Detail 2) | `app/detail-harian/[id].tsx` | `In Progress` | 2026-11-22 | Implementasi selesai, `tsc` & Metro bundle lulus; menunggu uji interaktif di Expo Go / HP Android |
| **F-13** | Tombol "Pesan / Chat WhatsApp" & "Rute Google Maps" | Halaman 4 (Detail 2) | `app/detail-harian/[id].tsx` | `In Progress` | 2026-11-23 | Otomatis menyisipkan link pin Google Maps kos pengguna pada pesan WA jika titik kos tersimpan; menunggu uji di HP |
| **F-14** | Bagian About Aplikasi LingkarKampus | Halaman 5 (Tab 3) | `app/(tabs)/profile.tsx` | `In Progress` | 2026-11-23 | Implementasi selesai + link repo `HeiDiam82/Lingkar-Kampus`, `tsc` & bundle lulus; menunggu uji di HP |
| **F-15** | Tombol "Usulkan Tempat Baru" | Halaman 5 (Tab 3) | `app/(tabs)/profile.tsx`, `components/SuggestPlaceModal.tsx` | `In Progress` | 2026-11-23 | Form dalam aplikasi (`POST /api/jasa-teknis` & `/api/kebutuhan-harian`) + pemilih titik peta; menunggu uji di HP |
| **F-16** | Bagian Profil Pengguna (Edit & Simpan Lokal) | Halaman 5 (Tab 3) | `app/(tabs)/profile.tsx`, `constants/profile.ts` | `In Progress` | 2026-11-23 | Profil pengguna (termasuk foto profil galeri/kamera `expo-image-picker` & `kosLat`/`kosLng`) tersimpan di `AsyncStorage`; menunggu uji di HP |
| **F-17** | Database Neon PostgreSQL & Seeding Data Real | Backend API & Database | SQL Editor Neon, `seed.sql` | `Done` | 2026-11-26 | 8 data asli sekitar UNDIP Tembalang per tabel (total 16 tempat) sudah ter-seed live ke Neon (`npm run db:seed -- --reset`) |
| **F-18** | REST API Jasa Teknis | Backend API & Database | `GET/POST /api/jasa-teknis`, `GET /api/jasa-teknis/:id` | `Done` | 2026-11-26 | Teruji live di Vercel (`https://lingkar-kampus-misy.vercel.app/api/jasa-teknis`, `8 rows`) & 11/11 unit test lulus |
| **F-19** | REST API Kebutuhan Harian | Backend API & Database | `GET/POST /api/kebutuhan-harian`, `GET /api/kebutuhan-harian/:id` | `Done` | 2026-11-26 | Teruji live di Vercel (`https://lingkar-kampus-misy.vercel.app/api/kebutuhan-harian`, `8 rows`) & 11/11 unit test lulus |
| **F-20** | Konfigurasi CORS & Deploy Vercel | Backend API & Database | `vercel.json`, env `DATABASE_URL` | `Done` | 2026-11-26 | Deployed & aktif di `https://lingkar-kampus-misy.vercel.app` (`/api/health` connected) |
| **F-21** | Build APK Android via EAS Build | Build & Distribusi | `eas.json`, EAS Build (`preview`) | `In Progress` | 2026-11-26 | `eas.json` (`buildType: "apk"`) sudah mengarah ke `https://lingkar-kampus-misy.vercel.app`; siap `eas login` & `npm run build:apk` |
| **F-22** | Pemilih Titik Peta Interaktif Area Kos (OSM + Search + GPS) | Halaman 5 & Form Usulan | `components/LocationPickerModal.tsx`, `components/LeafletMapView*.tsx`, `constants/location.ts` | `In Progress` | 2026-11-23 | Peta Leaflet OSM (tap/geser pin), search Photon/Nominatim, GPS `expo-location`, & simpan `kosLat`/`kosLng`; `tsc` & bundle lulus |
| **F-23** | Autentikasi Login, Register, & Seeding Akun Demo | Auth Full-Stack (Backend + Mobile) | `routes/auth.js`, `utils/auth.js`, `app/login.tsx`, `constants/auth.tsx`, `app/_layout.tsx` | `In Progress` | 2026-11-28 | Tabel `users` + 3 akun demo ter-seed di Neon, 15/15 unit test lulus, layar Login/Register + quick-fill demo + route guard & tombol Logout siap; menunggu `git push` Vercel & uji di HP |
| **F-24** | Animated Splash Screen LingkarKampus | Navigasi & Fondasi Mobile | `components/AppSplashScreen.tsx`, `app/_layout.tsx`, `app.json` | `Done` | 2026-11-28 | Splash screen animasi (logo pulse, slide-in branding, progress bar, fade-out mulus + sinkronisasi `expo-splash-screen` `#1E3A8A`) |

---

## 2. Detail & Kriteria Penerimaan per Fitur

### A. Navigasi & Fondasi Mobile
- [x] **F-01 — Bottom Navigation Bar & Root Stack Navigator:**
  - `app/_layout.tsx` mengelola navigasi Stack untuk tab utama dan halaman detail dinamis (`detail-teknis/[id]`, `detail-harian/[id]`).
  - `app/(tabs)/_layout.tsx` menampilkan 3 tab (*Jasa Teknis*, *Kebutuhan Kos*, *Profile*) dengan ikon `Ionicons` dan label yang jelas.
- [x] **F-02 — Konfigurasi API & Tipe Data:**
  - `constants/api.ts` menyimpan `API_BASE_URL` menuju endpoint Vercel (dengan fallback otomatis lokal/dev IP).
  - `constants/types.ts` mendefinisikan interface `JasaTeknis` dan `KebutuhanHarian` sesuai `DATABASE_API.md`.
- [x] **F-03 — Reusable UI Components & State Handling:**
  - Komponen `CardItem`, `LoadingState`, `ErrorState`, `EmptyState`, dan `SearchFilterBar` tersedia di folder `components/` dan konsisten secara visual.

### B. Halaman 1 — Katalog Jasa Teknis & Akademik (Tab 1)
- [ ] **F-04 — Daftar Katalog Jasa Teknis:**
  - Mengambil data dari `GET /api/jasa-teknis` dan merendernya menggunakan `FlatList`.
  - Setiap kartu menampilkan foto tempat, nama tempat, kategori, jam buka, dan estimasi harga.
  - Menekan kartu menavigasi ke `app/detail-teknis/[id].tsx` dengan membawa `id` item.
- [ ] **F-05 — Pencarian & Filter Kategori:**
  - Pengguna dapat mencari tempat berdasarkan nama/kata kunci dan/atau memfilter kategori (*Servis Laptop/HP*, *Fotokopi/Print 24 Jam*, *Toko Alat Tulis*).
- [ ] **F-06 — Pull-to-Refresh:**
  - Tarik layar ke bawah memicu `onRefresh` untuk mengambil data terbaru dari API tanpa *crash*.

### C. Halaman 2 — Detail Jasa Teknis & Akademik (Detail 1)
- [ ] **F-07 — Tampilan Detail Jasa Teknis:**
  - Parameter `id` terbaca via `useLocalSearchParams()`, kemudian mengambil detail dari `GET /api/jasa-teknis/:id`.
  - Menampilkan foto penuh, nama tempat, kategori, jam buka, estimasi harga, alamat lengkap, dan deskripsi layanan.
- [ ] **F-08 — Tombol "Hubungi via WhatsApp":**
  - Menekan tombol membuka WhatsApp menggunakan `Linking.openURL` dengan nomor `628...` dan pesan teks otomatis yang menyebut nama tempat.
- [ ] **F-09 — Tombol "Buka di Google Maps":**
  - Menekan tombol membuka lokasi tempat di aplikasi Google Maps/browser menggunakan `Linking.openURL(maps_url)`.

### D. Halaman 3 — Katalog Kebutuhan Harian Kos (Tab 2)
- [ ] **F-10 — Daftar Katalog Kebutuhan Harian:**
  - Mengambil data dari `GET /api/kebutuhan-harian` dan merendernya menggunakan `FlatList`.
  - Setiap kartu menampilkan foto tempat, nama tempat, kategori, tarif dasar, serta badge status `antar_jemput`.
  - Menekan kartu menavigasi ke `app/detail-harian/[id].tsx` dengan membawa `id` item.
- [ ] **F-11 — Pencarian/Filter & Pull-to-Refresh:**
  - Mendukung pencarian/filter kategori (*Laundry Kiloan*, *Agen Galon & Gas LPG*, *Bengkel/Tambal Ban*, *Katering Harian*) dan *pull-to-refresh*.

### E. Halaman 4 — Detail Kebutuhan Harian Kos (Detail 2)
- [ ] **F-12 — Tampilan Detail Kebutuhan Harian:**
  - Parameter `id` terbaca via `useLocalSearchParams()`, kemudian mengambil detail dari `GET /api/kebutuhan-harian/:id`.
  - Menampilkan foto penuh, nama tempat, kategori, tarif dasar, ketentuan antar-jemput, jam operasional, alamat lengkap, dan deskripsi layanan.
- [ ] **F-13 — Tombol "Pesan / Chat WhatsApp" & "Rute Google Maps":**
  - Kedua tombol aksi berfungsi membuka WhatsApp (dengan pesan otomatis beserta pin lokasi kos pengguna jika tersimpan) dan Google Maps via `Linking.openURL`.

### F. Halaman 5 — Profil Pengguna & About Aplikasi (Tab 3)
- [ ] **F-14 — Bagian About Aplikasi:**
  - Menampilkan logo aplikasi, nama & versi aplikasi, deskripsi singkat urgensi LingkarKampus, serta tautan repositori GitHub.
- [ ] **F-15 — Tombol "Usulkan Tempat Baru":**
  - Membuka form modal dalam aplikasi (`SuggestPlaceModal`) lengkap dengan pemilih titik peta opsional, lalu menyimpan tempat baru langsung melalui `POST /api/jasa-teknis` atau `POST /api/kebutuhan-harian`.
- [ ] **F-16 — Bagian Profil Pengguna (Edit & Simpan Lokal):**
  - Menampilkan foto profil (atau avatar inisial), dapat ganti/hapus foto lewat galeri atau kamera via `expo-image-picker`, nama pengguna, kampus/jurusan, area kos (beserta koordinat pin & tautan Maps jika ada), nomor HP, serta preferensi layanan antar-jemput yang tersimpan lokal via `AsyncStorage`.
- [ ] **F-22 — Pemilih Titik Peta Interaktif Area Kos (OSM + Search + GPS):**
  - Pengguna dapat mencari lokasi via Photon/Nominatim, mengambil GPS saat ini via `expo-location`, atau tap/geser pin di peta Leaflet OpenStreetMap untuk mengisi alamat dan koordinat (`kosLat`/`kosLng`) otomatis.

### G. Backend API & Database
- [x] **F-17 — Database Neon & Seeding Data Real:**
  - Tabel `jasa_teknis` dan `kebutuhan_harian` dibuat di Neon sesuai skema pada `DATABASE_API.md`.
  - Minimal 6–8 data asli sekitar kampus terisi di masing-masing tabel dengan `no_wa` format `628...`, `maps_url` aktif, dan `foto_url` valid.
- [x] **F-18 — REST API Jasa Teknis:**
  - `GET /api/jasa-teknis` (termasuk opsi query `?search=`/`?kategori=`), `GET /api/jasa-teknis/:id` (menangani `404`), dan `POST /api/jasa-teknis` (validasi `400` dan status `201`) berjalan sesuai kontrak.
- [x] **F-19 — REST API Kebutuhan Harian:**
  - `GET /api/kebutuhan-harian`, `GET /api/kebutuhan-harian/:id` (menangani `404`), dan `POST /api/kebutuhan-harian` (validasi `400` dan status `201`) berjalan sesuai kontrak.
- [x] **F-20 — CORS & Deploy Vercel:**
  - Middleware `cors` aktif, `DATABASE_URL` terpasang di environment Vercel, `vercel.json` terkonfigurasi, dan seluruh endpoint teruji publik.

### H. Build & Distribusi
- [ ] **F-21 — Build APK Android via EAS Build:**
  - Profil `preview` pada `eas.json` dikonfigurasi, build `.apk` sukses tanpa error, serta aplikasi terinstal dan teruji di perangkat Android fisik (termasuk uji cold-start Neon).

### I. Autentikasi Pengguna
- [ ] **F-23 — Login, Register, & Seeding Akun Demo:**
  - Tabel `users` di Neon PostgreSQL terinisialisasi dan ter-seed 3 akun demo (`mahasiswa@undip.ac.id`, `kos@lingkarkampus.id`, `admin@lingkarkampus.id`) dengan password hash `scrypt`.
  - Endpoint `POST /api/auth/login`, `POST /api/auth/register`, dan `GET /api/auth/me` berjalan dengan token HMAC-SHA256.
  - Aplikasi mobile menampilkan layar `app/login.tsx` (mode Masuk & Daftar + tombol isi cepat akun demo), route guard via `AuthProvider`, sinkronisasi data user ke Profil, serta tombol **Keluar dari Akun** di Tab Profil.

---

## 3. Riwayat Perubahan Fitur (Changelog)

Tambahkan entri terbaru di **baris paling atas** setiap ada implementasi, revisi asistensi, perbaikan bug, atau penambahan fitur baru.

| Tanggal | ID Fitur | Tipe | Ringkasan Perubahan | File / Komponen Terkait |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-28 | `F-24` | `Added` | Menambahkan animated splash screen (`AppSplashScreen`) dengan animasi spring logo, pulse ring, branding Area UNDIP Tembalang, progress bar, transisi fade-out mulus, dan menyelaraskan warna native `expo-splash-screen` ke `#1E3A8A`. | `lingkarkampus-app/components/AppSplashScreen.tsx`, `app/_layout.tsx`, `app.json` |
| 2026-11-28 | `F-23` | `Added` | Menambahkan sistem autentikasi full-stack (tabel `users`, seeding 3 akun demo di Neon, endpoint `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`, unit test auth, `AuthProvider` + route guard, layar `app/login.tsx` dengan quick-fill akun demo, dan tombol Logout di `profile.tsx`). | `lingkarkampus-api/src/routes/auth.js`, `src/utils/auth.js`, `schema.sql`, `scripts/seed-db.js`, `tests/auth.test.js`, `lingkarkampus-app/app/login.tsx`, `constants/auth.tsx`, `app/_layout.tsx`, `app/(tabs)/profile.tsx` |
| 2026-11-26 | `F-18` – `F-21` | `Changed` | Memperbaiki entrypoint serverless Vercel (`main: "api/index.js"`, guard `require.main === module`), memverifikasi deploy publik di `https://lingkar-kampus-misy.vercel.app`, dan memasang URL Vercel ke `lingkarkampus-app/eas.json`. | `lingkarkampus-api/package.json`, `lingkarkampus-api/src/server.js`, `lingkarkampus-app/eas.json` |
| 2026-11-26 | `F-21` | `Added` | Menambahkan konfigurasi EAS Build `eas.json` (profil `preview` dengan `android.buildType: "apk"` sesuai referensi Expo) dan script `npm run build:apk`. | `lingkarkampus-app/eas.json`, `lingkarkampus-app/package.json` |
| 2026-11-26 | `F-03`, `F-04`, `F-07`, `F-10`, `F-12`, `F-17` | `Changed` | Menambahkan 7 foto kategori editorial (`assets/images/cat-*.jpg`), meng-upgrade container gambar `CardItem`, hero banner katalog UNDIP Tembalang, dan hero detail dengan `expo-image` + fallback otomatis (`constants/categoryImages.ts`), serta mengganti database Neon menjadi 16 tempat asli sekitar UNDIP Tembalang (8 jasa teknis + 8 kebutuhan harian). | `lingkarkampus-app/assets/images/cat-*.jpg`, `constants/categoryImages.ts`, `components/CardItem.tsx`, `app/(tabs)/index.tsx`, `app/(tabs)/kebutuhan-harian.tsx`, `app/detail-*/[id].tsx`, `seed.sql`, `lingkarkampus-api/scripts/seed-db.js` |
| 2026-11-23 | `F-16` | `Added` | Menambahkan fitur ganti & hapus foto profil dari Galeri atau Kamera menggunakan `expo-image-picker`, menyimpan `avatarUri` di `AsyncStorage`, dan konfigurasi izin foto/kamera di `app.json`. | `lingkarkampus-app/app/(tabs)/profile.tsx`, `constants/profile.ts`, `app.json` |
| 2026-11-23 | `F-13`, `F-15`, `F-16`, `F-22` | `Added` | Menambahkan pemilih titik peta interaktif OpenStreetMap + Leaflet (`LocationPickerModal`, `LeafletMapView` + fallback `.web.tsx`), pencarian lokasi Photon/Nominatim, GPS `expo-location`, penyimpanan `kosLat`/`kosLng` di profil & form Usulkan Tempat Baru, serta sisipan otomatis pin kos di pesan WA kebutuhan harian. | `lingkarkampus-app/components/LocationPickerModal.tsx`, `LeafletMapView*.tsx`, `constants/location.ts`, `constants/mapHtml.ts`, `app/(tabs)/profile.tsx`, `app/detail-harian/[id].tsx` |
| 2026-11-23 | `F-14` – `F-16` | `Changed` | Mengubah Halaman 5 menjadi Profil Pengguna yang dapat diedit & disimpan lokal (`AsyncStorage`), mengganti redirect WhatsApp placeholder pada "Usulkan Tempat Baru" menjadi form modal dalam aplikasi (`POST /api/jasa-teknis` & `/api/kebutuhan-harian`), dan menautkan repo `HeiDiam82/Lingkar-Kampus`. | `lingkarkampus-app/app/(tabs)/profile.tsx`, `components/SuggestPlaceModal.tsx`, `constants/profile.ts`, `constants/api.ts` |
| 2026-11-22 | `F-01` – `F-16` | `Added` | Inisialisasi frontend Expo SDK 58 (`lingkarkampus-app`), instalasi `@expo/vector-icons`, setup Expo Router 3 tab + 2 detail dinamis, client API + constants, 5 komponen UI reusable, dan verifikasi `expo export` + `tsc --noEmit` lulus (0 error). | `lingkarkampus-app/` |
| 2026-11-22 | `F-18`, `F-20` | `Fixed` | Menambahkan `keepAliveTimeout = 65000` & `headersTimeout = 66000` serta handler error port di `src/server.js`, request logger di `src/app.js`, dan verifikasi live `POST /api/jasa-teknis` (`201 Created`). | `lingkarkampus-api/src/server.js`, `lingkarkampus-api/src/app.js` |
| 2026-11-22 | `F-17` – `F-19` | `Added` | Mengisi 7 data dummy/tabel di [seed.sql](./seed.sql), menambahkan script idempoten `scripts/seed-db.js` (`npm run db:seed`), serta memverifikasi endpoint live list (`7 rows/tabel`), detail (`/1`), dan filter di Neon (`200 OK`). | `seed.sql`, `lingkarkampus-api/scripts/seed-db.js`, `lingkarkampus-api/package.json` |
| 2026-11-22 | `F-17` – `F-19` | `Changed` | Konfigurasi `DATABASE_URL` Neon di `.env`, inisialisasi tabel live via `npm run db:init`, dan verifikasi koneksi `/api/health`, `/api/jasa-teknis`, serta `/api/kebutuhan-harian` (`200 OK`). | `lingkarkampus-api/.env`, `scripts/init-db.js` |
| 2026-11-22 | `F-17` – `F-20` | `Added` | Scaffold backend `lingkarkampus-api` (Express.js + `@neondatabase/serverless`), 6 endpoint REST API, health check `/api/health`, `vercel.json`, `schema.sql`, `scripts/init-db.js`, dan 11 unit test API lulus. | `lingkarkampus-api/` |
| 2026-11-22 | `F-01` – `F-21` | `Added` | Registrasi daftar fitur awal berdasarkan `PRD.md`, `TASK.md`, dan `DATABASE_API.md`. | `FEATURES.md` |

<!--
Template penambahan baris baru (salin ke baris paling atas tabel di atas):
| YYYY-MM-DD | `F-XX` | `Added` / `Changed` / `Fixed` / `Removed` | Deskripsi singkat apa yang ditambahkan atau diubah. | `path/file.tsx` |
-->
