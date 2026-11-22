-- =============================================================================
-- Seed Data Dummy Awal - LingkarKampus (Neon PostgreSQL)
-- =============================================================================
-- Catatan:
-- 1. Pastikan tabel `jasa_teknis` dan `kebutuhan_harian` sudah dibuat terlebih dahulu
--    menggunakan query CREATE TABLE pada `DATABASE_API.md` / `npm run db:init`.
-- 2. Data di bawah ini adalah 7 data dummy realistis per tabel untuk keperluan
--    pengembangan & pengujian awal. Sebelum responsi, ganti atau perbarui dengan
--    minimal 6–8 data ASLI di sekitar kampus Anda (nomor WA aktif format `628...`,
--    link Google Maps lokasi nyata, dan URL foto asli).
-- =============================================================================

-- Seed: Jasa Teknis & Akademik (7 data)
INSERT INTO jasa_teknis (
  nama_tempat, kategori, foto_url, jam_buka, estimasi_harga, alamat, deskripsi, no_wa, maps_url
) VALUES
(
  'Dokter Laptop Kampus',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/1E3A8A/FFFFFF/png?text=Dokter+Laptop',
  '09.00 - 21.00 WIB',
  'Rp 50.000 - Rp 300.000',
  'Jl. Banjarsari No. 12, Sekitar Kampus',
  'Melayani instal ulang OS, pembersihan debu & ganti thermal paste, upgrade SSD/RAM, serta servis hardware laptop ringan.',
  '6281234567801',
  'https://www.google.com/maps/search/?api=1&query=Dokter+Laptop+Kampus+Banjarsari'
),
(
  'Klinik HP & Gadget Kampus',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/1D4ED8/FFFFFF/png?text=Klinik+HP',
  '10.00 - 21.30 WIB',
  'Rp 75.000 - Rp 450.000',
  'Jl. Sirojudin No. 18, Sekitar Kampus',
  'Ganti LCD, baterai, konektor charger, dan perbaikan software Android maupun iPhone dengan estimasi transparan.',
  '6281234567802',
  'https://www.google.com/maps/search/?api=1&query=Klinik+HP+Gadget+Sirojudin'
),
(
  'Teknisi Laptop Kilat 24/7',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/0F172A/FFFFFF/png?text=Teknisi+Kilat',
  '24 Jam (Janji Temu)',
  'Rp 50.000 - Rp 250.000',
  'Jl. Mulawarman Raya No. 7, Sekitar Kampus',
  'Penanganan darurat laptop bluescreen, backup data tugas akhir, dan konsultasi rakit PC mahasiswa.',
  '6281234567803',
  'https://www.google.com/maps/search/?api=1&query=Teknisi+Laptop+Kilat+Mulawarman'
),
(
  'Print 24 Jam Express',
  'Fotokopi/Print 24 Jam',
  'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Print+24+Jam',
  '24 Jam',
  'Rp 500 - Rp 2.000 / lembar',
  'Jl. Gondang Raya No. 5, Sekitar Kampus',
  'Cetak tugas mendadak, print warna/hitam-putih, fotokopi, scan dokumen, dan jilid mika/spiral 24 jam penuh.',
  '6281234567804',
  'https://www.google.com/maps/search/?api=1&query=Print+24+Jam+Express+Gondang'
),
(
  'Copy Center & Jilid Skripsi Nusantara',
  'Fotokopi/Print 24 Jam',
  'https://placehold.co/600x400/0E7490/FFFFFF/png?text=Copy+Center+Skripsi',
  '06.30 - 23.00 WIB',
  'Rp 300 - Rp 35.000 / paket',
  'Jl. Ngesrep Timur V No. 14, Sekitar Kampus',
  'Spesialis cetak dan jilid hardcover/softcover skripsi, cetak poster A3, serta laminating cepat.',
  '6281234567805',
  'https://www.google.com/maps/search/?api=1&query=Copy+Center+Skripsi+Ngesrep'
),
(
  'ATK & Perlengkapan Kuliah Sejahtera',
  'Toko Alat Tulis',
  'https://placehold.co/600x400/047857/FFFFFF/png?text=ATK+Sejahtera',
  '07.30 - 21.00 WIB',
  'Rp 2.500 - Rp 75.000',
  'Jl. Prof. Soedarto No. 22, Sekitar Kampus',
  'Menyediakan kertas A4/F4, map laporan, binder, pulpen teknis, tinta printer, dan perlengkapan ujian.',
  '6281234567806',
  'https://www.google.com/maps/search/?api=1&query=Toko+Alat+Tulis+Sejahtera+Soedarto'
),
(
  'Koperasi Alat Tulis Mahasiswa',
  'Toko Alat Tulis',
  'https://placehold.co/600x400/065F46/FFFFFF/png?text=Koperasi+ATK',
  '08.00 - 17.00 WIB',
  'Rp 2.000 - Rp 50.000',
  'Kompleks Gerbang Utama Kampus No. 2',
  'Alat tulis kuliah harga mahasiswa, buku catatan, kalkulator ilmiah, dan perlengkapan praktikum.',
  '6281234567807',
  'https://www.google.com/maps/search/?api=1&query=Koperasi+Alat+Tulis+Mahasiswa+Kampus'
);

-- Seed: Kebutuhan Harian Kos (7 data)
INSERT INTO kebutuhan_harian (
  nama_tempat, kategori, foto_url, tarif_dasar, antar_jemput, ketentuan_antar_jemput, jam_operasional, alamat, deskripsi, no_wa, maps_url
) VALUES
(
  'Laundry Kilat Anak Kos',
  'Laundry Kiloan',
  'https://placehold.co/600x400/4338CA/FFFFFF/png?text=Laundry+Kilat',
  'Rp 6.000 / kg',
  TRUE,
  'Gratis antar-jemput radius 1.5 km, minimal 3 kg',
  '07.00 - 21.00 WIB',
  'Jl. Mulawarman Selatan No. 8',
  'Cuci kering setrika wangi dan rapi. Tersedia paket reguler 2 hari, kilat 1 hari, dan ekspres 6 jam.',
  '6281234567808',
  'https://www.google.com/maps/search/?api=1&query=Laundry+Kilat+Anak+Kos+Mulawarman'
),
(
  'Laundry Self-Service 24 Jam',
  'Laundry Kiloan',
  'https://placehold.co/600x400/6D28D9/FFFFFF/png?text=Laundry+24+Jam',
  'Rp 10.000 / mesin (7 kg)',
  FALSE,
  NULL,
  '24 Jam',
  'Jl. Banjarsari Selatan No. 19',
  'Mesin cuci dan pengering koin/QRIS mandiri, cocok untuk cuci malam hari atau saat butuh baju kering cepat.',
  '6281234567809',
  'https://www.google.com/maps/search/?api=1&query=Laundry+Self+Service+24+Jam+Banjarsari'
),
(
  'Agen Galon & Gas Berkah',
  'Agen Galon & Gas LPG',
  'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Agen+Galon+Berkah',
  'Rp 19.000 / galon',
  TRUE,
  'Antar sampai depan kamar kos tanpa biaya tambahan',
  '06.30 - 22.00 WIB',
  'Jl. Sirojudin No. 20',
  'Menyediakan air galon bermerek (Aqua/Le Minerale), isi ulang RO, dan gas LPG 3 kg / 12 kg.',
  '6281234567810',
  'https://www.google.com/maps/search/?api=1&query=Agen+Galon+Gas+Berkah+Sirojudin'
),
(
  'Depot Air Isi Ulang Segar Kampus',
  'Agen Galon & Gas LPG',
  'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Depot+Air+Segar',
  'Rp 6.000 / galon',
  TRUE,
  'Gratis antar area kos sekitar kampus, minimal 2 galon',
  '07.00 - 21.00 WIB',
  'Jl. Gondang Barat No. 11',
  'Air minum isi ulang filtrasi RO + UV higienis dengan layanan pesan cepat via WhatsApp.',
  '6281234567811',
  'https://www.google.com/maps/search/?api=1&query=Depot+Air+Isi+Ulang+Segar+Gondang'
),
(
  'Tambal Ban & Servis Motor Pak Budi',
  'Bengkel/Tambal Ban',
  'https://placehold.co/600x400/B45309/FFFFFF/png?text=Tambal+Ban+Pak+Budi',
  'Rp 15.000 / ban',
  FALSE,
  NULL,
  '07.00 - 23.00 WIB',
  'Jl. Prof. Soedarto No. 3',
  'Tambal ban tubeless maupun ban dalam, isi angin nitrogen, ganti oli, dan servis ringan motor harian.',
  '6281234567812',
  'https://www.google.com/maps/search/?api=1&query=Tambal+Ban+Servis+Motor+Soedarto'
),
(
  'Bengkel Panggilan Motor Kampus',
  'Bengkel/Tambal Ban',
  'https://placehold.co/600x400/C2410C/FFFFFF/png?text=Bengkel+Panggilan',
  'Rp 25.000 / panggilan',
  TRUE,
  'Layanan mekanik panggilan ke area kos/kampus radius 3 km',
  '08.00 - 22.00 WIB',
  'Jl. Ngesrep Barat No. 15',
  'Penanganan darurat motor mogok di kos, ganti aki, tambal ban panggilan, dan servis berkala.',
  '6281234567813',
  'https://www.google.com/maps/search/?api=1&query=Bengkel+Panggilan+Motor+Ngesrep'
),
(
  'Katering Harian Anak Kos Bu Sari',
  'Katering Harian',
  'https://placehold.co/600x400/BE123C/FFFFFF/png?text=Katering+Bu+Sari',
  'Rp 15.000 / porsi',
  TRUE,
  'Gratis antar makan siang (11.30 WIB) & malam (18.00 WIB) ke kos',
  '08.00 - 19.00 WIB',
  'Jl. Banjarsari Tengah No. 6',
  'Paket makan siang dan malam rumahan bergizi untuk mahasiswa, bisa langganan mingguan atau harian.',
  '6281234567814',
  'https://www.google.com/maps/search/?api=1&query=Katering+Harian+Anak+Kos+Banjarsari'
);
