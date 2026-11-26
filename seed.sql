-- =============================================================================
-- Seed Data Real Area UNDIP Tembalang - LingkarKampus (Neon PostgreSQL)
-- =============================================================================
-- Catatan:
-- 1. Pastikan tabel `jasa_teknis` dan `kebutuhan_harian` sudah dibuat terlebih dahulu
--    menggunakan query CREATE TABLE pada `DATABASE_API.md` / `npm run db:init`.
-- 2. Seluruh data di bawah ini adalah 8 layanan nyata sekitar kampus UNDIP Tembalang,
--    Semarang per tabel (total 16 tempat) lengkap dengan alamat, nomor WA format `628...`,
--    dan tautan pencarian Google Maps.
-- =============================================================================

-- Seed: Jasa Teknis & Akademik Sekitar UNDIP Tembalang (8 data real)
INSERT INTO jasa_teknis (
  nama_tempat, kategori, foto_url, jam_buka, estimasi_harga, alamat, deskripsi, no_wa, maps_url
) VALUES
(
  'Nusantara Komputer Tembalang',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/1E3A8A/FFFFFF/png?text=Nusantara+Komputer',
  '09.00 - 21.00 WIB',
  'Rp 50.000 - Rp 350.000',
  'Jl. KH. Sirojudin No.29B, Tembalang, Kec. Tembalang, Kota Semarang',
  'Servis hardware dan software laptop, instal ulang OS, upgrade SSD/RAM, pembersihan & ganti thermal paste, serta sparepart laptop dekat UNDIP.',
  '6289620241313',
  'https://www.google.com/maps/search/?api=1&query=Nusantara+Komputer+Tembalang+Semarang'
),
(
  'KM Computer (Pusat Service Laptop Tembalang)',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/1D4ED8/FFFFFF/png?text=KM+Computer',
  '09.00 - 20.00 WIB',
  'Rp 50.000 - Rp 300.000',
  'Jl. Gondang Timur II No.8, Bulusan, Kec. Tembalang, Kota Semarang',
  'Perbaikan laptop rusak, upgrade komponen SSD/RAM, rakit PC, dan aksesoris komputer untuk mahasiswa area Bulusan & Tembalang.',
  '6285640434638',
  'https://www.google.com/maps/search/?api=1&query=KM+Computer+Tembalang+Semarang'
),
(
  'Vislap Service Laptop 24 Jam Tembalang',
  'Servis Laptop/HP',
  'https://placehold.co/600x400/0F172A/FFFFFF/png?text=Vislap+24+Jam',
  '24 Jam',
  'Rp 75.000 - Rp 400.000',
  'Jl. Iwenisari Timur 2 No.11A, Tembalang, Kec. Tembalang, Kota Semarang',
  'Layanan darurat servis laptop 24 jam dan penyelamatan data (data recovery) untuk mahasiswa UNDIP yang mengalami kendala mendadak.',
  '6285867662312',
  'https://www.google.com/maps/search/?api=1&query=Vislap+Service+Laptop+Tembalang+Semarang'
),
(
  'Fotocopi Anda 24 Jam',
  'Fotokopi/Print 24 Jam',
  'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Fotocopi+Anda',
  '24 Jam',
  'Rp 300 - Rp 2.000 / lembar',
  'Jl. Sipodang No.17, Bulusan, Kec. Tembalang, Kota Semarang',
  'Layanan fotokopi, print tugas warna/hitam-putih, scan dokumen, dan jilid cepat yang buka 24 jam di area Bulusan dekat UNDIP.',
  '6285728024635',
  'https://www.google.com/maps/search/?api=1&query=Fotocopi+Anda+Bulusan+Tembalang+Semarang'
),
(
  'Xeon 2 Fotocopy 24 Jam',
  'Fotokopi/Print 24 Jam',
  'https://placehold.co/600x400/0E7490/FFFFFF/png?text=Xeon+2+Fotocopy',
  '24 Jam',
  'Rp 300 - Rp 2.500 / lembar',
  'Jl. Banjarsari Selatan No.1, Pedalangan, Kec. Tembalang, Kota Semarang',
  'Percetakan dan fotokopi 24 jam andalan mahasiswa Banjarsari & Pedalangan untuk print tugas, laporan praktikum, dan jilid skripsi.',
  '6281329914500',
  'https://www.google.com/maps/search/?api=1&query=Xeon+2+Fotocopy+Banjarsari+Tembalang+Semarang'
),
(
  'Agung 2 Print & Fotocopy',
  'Fotokopi/Print 24 Jam',
  'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Agung+2+Print',
  '07.00 - 22.00 WIB',
  'Rp 300 - Rp 30.000 / paket',
  'Jl. Banjarsari No.64, Tembalang, Kec. Tembalang, Kota Semarang',
  'Print dokumen, fotokopi, cetak poster/warna, serta jilid softcover dan hardcover skripsi di jalur kos Banjarsari.',
  '6281259625665',
  'https://www.google.com/maps/search/?api=1&query=Agung+2+Print+Fotocopy+Banjarsari+Tembalang'
),
(
  'Annida Book & Stationery Tembalang',
  'Toko Alat Tulis',
  'https://placehold.co/600x400/047857/FFFFFF/png?text=Annida+Stationery',
  '07.00 - 21.00 WIB',
  'Rp 2.000 - Rp 75.000',
  'Jl. KH. Sirojudin No.14, Tembalang, Kec. Tembalang, Kota Semarang',
  'Toko alat tulis dan buku favorit mahasiswa UNDIP dengan pilihan lengkap kertas, binder, pulpen, perlengkapan praktikum, hingga kado.',
  '6285101556402',
  'https://www.google.com/maps/search/?api=1&query=Annida+Book+Stationery+Sirojudin+Tembalang'
),
(
  'Sumurboto Stationery',
  'Toko Alat Tulis',
  'https://placehold.co/600x400/065F46/FFFFFF/png?text=Sumurboto+ATK',
  '08.00 - 21.00 WIB',
  'Rp 2.000 - Rp 100.000',
  'Jl. Prof. Soedarto No.88, Sumurboto, Kec. Banyumanik, Kota Semarang',
  'Toko alat tulis 2 lantai yang luas di jalur utama menuju UNDIP, menyediakan ATK eceran/grosir, perlengkapan gambar teknik, dan kebutuhan kuliah.',
  '628112886380',
  'https://www.google.com/maps/search/?api=1&query=Sumurboto+Stationery+Prof+Soedarto+Semarang'
);

-- Seed: Kebutuhan Harian Kos Sekitar UNDIP Tembalang (8 data real)
INSERT INTO kebutuhan_harian (
  nama_tempat, kategori, foto_url, tarif_dasar, antar_jemput, ketentuan_antar_jemput, jam_operasional, alamat, deskripsi, no_wa, maps_url
) VALUES
(
  'Orange Laundry Banjarsari',
  'Laundry Kiloan',
  'https://placehold.co/600x400/4338CA/FFFFFF/png?text=Orange+Laundry',
  'Rp 6.000 / kg',
  TRUE,
  'Layanan antar-jemput area Tembalang & Banjarsari, konfirmasi minimal berat via WA',
  '07.00 - 21.00 WIB',
  'Jl. Banjarsari Raya No.48, Tembalang, Kec. Tembalang, Kota Semarang',
  'Laundry kiloan dan satuan populer di sekitar UNDIP dengan layanan antar-jemput, cuci kering setrika rapi, dan paket ekspres.',
  '6285888889926',
  'https://www.google.com/maps/search/?api=1&query=Orange+Laundry+Banjarsari+Tembalang+Semarang'
),
(
  'Point Laundry Tembalang',
  'Laundry Kiloan',
  'https://placehold.co/600x400/6D28D9/FFFFFF/png?text=Point+Laundry',
  'Rp 6.500 / kg',
  TRUE,
  'Antar-jemput area Tembalang & sekitar UNDIP dengan penimbangan transparan',
  '07.30 - 21.00 WIB',
  'Jl. Adipati Unus No.2, Tembalang, Kec. Tembalang, Kota Semarang',
  'Melayani cuci kiloan, bedcover, dan satuan untuk mahasiswa Tembalang dengan foto timbangan transparan dan antar-jemput.',
  '6282234272054',
  'https://www.google.com/maps/search/?api=1&query=Point+Laundry+Adipati+Unus+Tembalang+Semarang'
),
(
  'Pak Kris Air Galon & Gas Tembalang',
  'Agen Galon & Gas LPG',
  'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Pak+Kris+Galon',
  'Rp 19.000 / galon',
  TRUE,
  'Antar langsung sampai depan kamar kos sekitar UNDIP Tembalang',
  '07.00 - 21.00 WIB',
  'Area Tembalang & Sekitar Kampus UNDIP, Kota Semarang',
  'Layanan antar air galon mineral/isi ulang dan tabung gas LPG langganan anak kos di kawasan Tembalang UNDIP.',
  '6281325766173',
  'https://www.google.com/maps/search/?api=1&query=Agen+Galon+Gas+Tembalang+UNDIP+Semarang'
),
(
  'Mas-Mas Galon & Gas Tembalang',
  'Agen Galon & Gas LPG',
  'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Mas+Galon+Tembalang',
  'Rp 18.000 / galon',
  TRUE,
  'Pesan lewat WhatsApp, diantar ke area kos Tembalang dan sekitarnya',
  '07.00 - 21.30 WIB',
  'Area Banjarsari, Bulusan & Tembalang, Kota Semarang',
  'Jasa antar galon air minum dan gas LPG 3 kg / 12 kg untuk kebutuhan harian anak kos sekitar kampus UNDIP.',
  '6281320714335',
  'https://www.google.com/maps/search/?api=1&query=Galon+Gas+Tembalang+Semarang'
),
(
  'Bengkel Motor Royan Wijaya',
  'Bengkel/Tambal Ban',
  'https://placehold.co/600x400/B45309/FFFFFF/png?text=Bengkel+Royan',
  'Rp 15.000 / layanan',
  FALSE,
  NULL,
  '08.00 - 18.00 WIB',
  'Jl. KH. Sirojudin No.34, Tembalang, Kec. Tembalang, Kota Semarang',
  'Bengkel motor dan tambal ban strategis di Jl. KH. Sirojudin dekat kos mahasiswa UNDIP, melayani ganti oli, servis rutin, dan perbaikan ringan.',
  '6283838796046',
  'https://www.google.com/maps/search/?api=1&query=Bengkel+Motor+Royan+Wijaya+Sirojudin+Tembalang'
),
(
  'Tambal Ban Panggilan Tembalang Sumurboto',
  'Bengkel/Tambal Ban',
  'https://placehold.co/600x400/C2410C/FFFFFF/png?text=Tambal+Ban+Panggilan',
  'Rp 25.000 / panggilan',
  TRUE,
  'Layanan darurat panggilan ke lokasi ban bocor sekitar UNDIP & Tembalang',
  '24 Jam (Panggilan Darurat)',
  'Jl. Ngesrep Timur V, Sumurboto, Kec. Banyumanik / Tembalang, Semarang',
  'Jasa tambal ban panggilan darurat untuk motor bocor di sekitar kampus UNDIP, Sumurboto, dan kawasan kos Tembalang.',
  '6285848952236',
  'https://www.google.com/maps/search/?api=1&query=Tambal+Ban+Ngesrep+Timur+V+Sumurboto+Semarang'
),
(
  'Aisy Catering Harian Semarang',
  'Katering Harian',
  'https://placehold.co/600x400/BE123C/FFFFFF/png?text=Aisy+Catering',
  'Rp 15.000 / porsi',
  TRUE,
  'Pengantaran rutin harian ke area kos Banyumanik & Tembalang',
  '07.00 - 18.00 WIB',
  'Jl. Gaharu Barat Dalam IV No.264, Srondol Wetan, Banyumanik (Sekitar Tembalang)',
  'Katering masakan rumahan harian dengan menu berganti setiap hari, cocok untuk langganan makan siang/malam mahasiswa sekitar UNDIP.',
  '6285325081321',
  'https://www.google.com/maps/search/?api=1&query=Aisy+Catering+Harian+Srondol+Semarang'
),
(
  'Natural Catering Tembalang',
  'Katering Harian',
  'https://placehold.co/600x400/9F1239/FFFFFF/png?text=Natural+Catering',
  'Rp 16.000 / porsi',
  TRUE,
  'Antar paket katering harian dan nasi box wilayah Tembalang & Kedungmundu',
  '08.00 - 19.00 WIB',
  'Jl. Ketileng Timur I No.71, Kedungmundu, Kec. Tembalang, Kota Semarang',
  'Menyediakan paket katering harian anak kos, menu sehat rumahan, dan nasi box untuk acara kampus di area Tembalang.',
  '6282133962004',
  'https://www.google.com/maps/search/?api=1&query=Natural+Catering+Ketileng+Tembalang+Semarang'
);
