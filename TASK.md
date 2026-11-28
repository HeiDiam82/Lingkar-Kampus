# Task Breakdown & Timeline - LingkarKampus (TA Praktikum PPB 2026)

Dokumen ini melacak progres pengerjaan Tugas Akhir dari tahap pendaftaran judul hingga hari responsi.

## Fase 1: Administrasi & Perancangan (13 – 15 November 2026)
- [x] Menentukan platform pengembangan: **React Native (Expo)**.
- [x] Menentukan judul Tugas Akhir: **LingkarKampus: Aplikasi Informasi Jasa Penunjang Perkuliahan dan Fasilitas Harian Anak Kos**.
- [ ] Mengisi form pendaftaran judul TA dan memilih asisten pembimbing (Deadline: 15 Nov 2026).
- [ ] Membuat repositori GitHub untuk Backend (`lingkarkampus-api`) dan Frontend (`lingkarkampus-app`).

## Fase 2: Kurasi Data Real & Pembuatan Backend API (14 – 16 November 2026)
- [x] Membuat project database PostgreSQL baru di **Neon.tech**.
- [x] Menjalankan query pembuatan tabel `jasa_teknis` dan `kebutuhan_harian` di SQL Editor Neon.
- [x] Mengumpulkan minimal 6–8 data asli sekitar kampus untuk masing-masing tabel (dari Google Maps & rekomendasi teman kos).
- [x] Memasukkan data asli ke database Neon (lengkap dengan nomor WA format `628...` dan link Google Maps). *(Terisi 8 data asli sekitar UNDIP Tembalang per tabel via `npm run db:seed -- --reset`).*
- [x] Inisialisasi project **Express.js** (`npm init -y`, install `express`, `cors`, `dotenv`, `@neondatabase/serverless`).
- [x] Membuat 4 endpoint `GET` utama (List & Detail untuk kedua tabel) dan 2 endpoint `POST`.
- [x] Menambahkan konfigurasi `vercel.json` dan melakukan deploy API ke **Vercel**. *(Live di `https://lingkar-kampus-misy.vercel.app`).*
- [x] Menguji seluruh endpoint publik Vercel menggunakan Postman / Browser.

## Fase 3: Setup Project React Native & Navigasi (17 – 18 November 2026)
- [x] Inisialisasi project Expo baru (`npx create-expo-app@latest lingkarkampus-app`).
- [x] Mengatur struktur folder **Expo Router** untuk *Bottom Navigation Bar* (`app/(tabs)/_layout.tsx`) dengan 3 tab: *Jasa Teknis*, *Kebutuhan Kos*, dan *Profile*.
- [x] Menambahkan ikon pada *Bottom Navigation Bar* menggunakan `@expo/vector-icons` (Ionicons).
- [x] Membuat file konstanta `constants/api.ts` untuk menyimpan Base URL API Vercel. *(Mendukung `EXPO_PUBLIC_API_URL`, auto-detect IP dev Expo Go, maupun URL produksi Vercel).*

## Fase 4: Implementasi 5 Halaman & Integrasi API (19 – 21 November 2026)
- [x] **Halaman 1 (List Jasa Teknis):** Fetch data dari `GET /api/jasa-teknis`, tampilkan dengan `FlatList`, tambahkan indikator *loading* dan *pull-to-refresh*.
- [x] **Halaman 2 (Detail Jasa Teknis):** Tangkap parameter `id` menggunakan `useLocalSearchParams()`, fetch data dari `GET /api/jasa-teknis/:id`, dan pasang tombol `Linking.openURL` untuk WhatsApp & Maps.
- [x] **Halaman 3 (List Kebutuhan Harian):** Fetch data dari `GET /api/kebutuhan-harian`, tampilkan dengan `FlatList` beserta badge info antar-jemput.
- [x] **Halaman 4 (Detail Kebutuhan Harian):** Tangkap parameter `id`, fetch data dari `GET /api/kebutuhan-harian/:id`, dan pasang tombol aksi WhatsApp & Maps.
- [x] **Halaman 5 (Profile & About):** Buat tampilan informasi aplikasi LingkarKampus, tombol usulan tempat baru, dan biodata lengkap pembuat. *(Diperbarui menjadi Profil Pengguna yang dapat diedit & tersimpan lokal via `AsyncStorage` serta form modal dalam aplikasi untuk Usulkan Tempat Baru).*

## Fase 5: Asistensi, Polish UI, & Build APK (22 – 24 November 2026)
- [ ] Merapikan tampilan UI/UX (konsistensi warna, margin, tampilan *error state* jika tidak ada internet).
- [ ] **Wajib:** Melakukan asistensi aplikasi (minimal 1 kali) ke asisten pembimbing dan mengisi lembar asistensi Tugas Akhir.
- [ ] Melakukan revisi/perbaikan jika ada masukan dari asisten pembimbing.
- [ ] Mengonfigurasi **EAS Build** (`npx eas-cli build:configure`) dan melakukan build file `.apk` (`eas build -p android --profile preview`) untuk nilai tambahan.
- [ ] Mengunduh dan menguji instalasi file `.apk` di HP Android fisik.
- [ ] Push seluruh *source code* final ke GitHub, perbarui `README.md` (tambahkan screenshot aplikasi & link unduh APK), dan kumpulkan link repositori.

## Fase 6: Responsi Tugas Akhir (25 – 28 November 2026)
- [ ] Memastikan aplikasi terinstal di HP dan database Neon dalam keadaan aktif (panggil API 2 menit sebelum responsi dimulai agar tidak terkena *cold start*).
- [ ] Melaksanakan responsi Tugas Akhir bersama asisten penguji.

