require('dotenv').config();
const { getSql } = require('../src/db');
const { hashPassword } = require('../src/utils/auth');

const USERS_SEED = [
  {
    nama: 'Farrel Mahasiswa',
    email: 'mahasiswa@undip.ac.id',
    password: 'mahasiswa123',
    kampus_jurusan: 'Teknik Komputer - UNDIP',
    area_kos: 'Jl. Banjarsari, Tembalang, Semarang',
    no_hp: '081234567890',
    role: 'mahasiswa',
  },
  {
    nama: 'Raka Anak Kos',
    email: 'kos@lingkarkampus.id',
    password: 'kos12345',
    kampus_jurusan: 'Informatika - UNDIP',
    area_kos: 'Jl. KH. Sirojudin, Tembalang, Semarang',
    no_hp: '085612345678',
    role: 'mahasiswa',
  },
  {
    nama: 'Admin LingkarKampus',
    email: 'admin@lingkarkampus.id',
    password: 'admin123',
    kampus_jurusan: 'Pengelola Direktori UNDIP',
    area_kos: 'Tembalang, Semarang',
    no_hp: '',
    role: 'admin',
  },
];

const JASA_TEKNIS_SEED = [
  {
    nama_tempat: 'Nusantara Komputer Tembalang',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/1E3A8A/FFFFFF/png?text=Nusantara+Komputer',
    jam_buka: '09.00 - 21.00 WIB',
    estimasi_harga: 'Rp 50.000 - Rp 350.000',
    alamat: 'Jl. KH. Sirojudin No.29B, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Servis hardware dan software laptop, instal ulang OS, upgrade SSD/RAM, pembersihan & ganti thermal paste, serta sparepart laptop dekat UNDIP.',
    no_wa: '6289620241313',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Nusantara+Komputer+Tembalang+Semarang',
  },
  {
    nama_tempat: 'KM Computer (Pusat Service Laptop Tembalang)',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/1D4ED8/FFFFFF/png?text=KM+Computer',
    jam_buka: '09.00 - 20.00 WIB',
    estimasi_harga: 'Rp 50.000 - Rp 300.000',
    alamat: 'Jl. Gondang Timur II No.8, Bulusan, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Perbaikan laptop rusak, upgrade komponen SSD/RAM, rakit PC, dan aksesoris komputer untuk mahasiswa area Bulusan & Tembalang.',
    no_wa: '6285640434638',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=KM+Computer+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Vislap Service Laptop 24 Jam Tembalang',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/0F172A/FFFFFF/png?text=Vislap+24+Jam',
    jam_buka: '24 Jam',
    estimasi_harga: 'Rp 75.000 - Rp 400.000',
    alamat: 'Jl. Iwenisari Timur 2 No.11A, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Layanan darurat servis laptop 24 jam dan penyelamatan data (data recovery) untuk mahasiswa UNDIP yang mengalami kendala mendadak.',
    no_wa: '6285867662312',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Vislap+Service+Laptop+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Fotocopi Anda 24 Jam',
    kategori: 'Fotokopi/Print 24 Jam',
    foto_url: 'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Fotocopi+Anda',
    jam_buka: '24 Jam',
    estimasi_harga: 'Rp 300 - Rp 2.000 / lembar',
    alamat: 'Jl. Sipodang No.17, Bulusan, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Layanan fotokopi, print tugas warna/hitam-putih, scan dokumen, dan jilid cepat yang buka 24 jam di area Bulusan dekat UNDIP.',
    no_wa: '6285728024635',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Fotocopi+Anda+Bulusan+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Xeon 2 Fotocopy 24 Jam',
    kategori: 'Fotokopi/Print 24 Jam',
    foto_url: 'https://placehold.co/600x400/0E7490/FFFFFF/png?text=Xeon+2+Fotocopy',
    jam_buka: '24 Jam',
    estimasi_harga: 'Rp 300 - Rp 2.500 / lembar',
    alamat: 'Jl. Banjarsari Selatan No.1, Pedalangan, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Percetakan dan fotokopi 24 jam andalan mahasiswa Banjarsari & Pedalangan untuk print tugas, laporan praktikum, dan jilid skripsi.',
    no_wa: '6281329914500',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Xeon+2+Fotocopy+Banjarsari+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Agung 2 Print & Fotocopy',
    kategori: 'Fotokopi/Print 24 Jam',
    foto_url: 'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Agung+2+Print',
    jam_buka: '07.00 - 22.00 WIB',
    estimasi_harga: 'Rp 300 - Rp 30.000 / paket',
    alamat: 'Jl. Banjarsari No.64, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Print dokumen, fotokopi, cetak poster/warna, serta jilid softcover dan hardcover skripsi di jalur kos Banjarsari.',
    no_wa: '6281259625665',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Agung+2+Print+Fotocopy+Banjarsari+Tembalang',
  },
  {
    nama_tempat: 'Annida Book & Stationery Tembalang',
    kategori: 'Toko Alat Tulis',
    foto_url: 'https://placehold.co/600x400/047857/FFFFFF/png?text=Annida+Stationery',
    jam_buka: '07.00 - 21.00 WIB',
    estimasi_harga: 'Rp 2.000 - Rp 75.000',
    alamat: 'Jl. KH. Sirojudin No.14, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Toko alat tulis dan buku favorit mahasiswa UNDIP dengan pilihan lengkap kertas, binder, pulpen, perlengkapan praktikum, hingga kado.',
    no_wa: '6285101556402',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Annida+Book+Stationery+Sirojudin+Tembalang',
  },
  {
    nama_tempat: 'Sumurboto Stationery',
    kategori: 'Toko Alat Tulis',
    foto_url: 'https://placehold.co/600x400/065F46/FFFFFF/png?text=Sumurboto+ATK',
    jam_buka: '08.00 - 21.00 WIB',
    estimasi_harga: 'Rp 2.000 - Rp 100.000',
    alamat: 'Jl. Prof. Soedarto No.88, Sumurboto, Kec. Banyumanik, Kota Semarang',
    deskripsi:
      'Toko alat tulis 2 lantai yang luas di jalur utama menuju UNDIP, menyediakan ATK eceran/grosir, perlengkapan gambar teknik, dan kebutuhan kuliah.',
    no_wa: '628112886380',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Sumurboto+Stationery+Prof+Soedarto+Semarang',
  },
];

const KEBUTUHAN_HARIAN_SEED = [
  {
    nama_tempat: 'Orange Laundry Banjarsari',
    kategori: 'Laundry Kiloan',
    foto_url: 'https://placehold.co/600x400/4338CA/FFFFFF/png?text=Orange+Laundry',
    tarif_dasar: 'Rp 6.000 / kg',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Layanan antar-jemput area Tembalang & Banjarsari, konfirmasi minimal berat via WA',
    jam_operasional: '07.00 - 21.00 WIB',
    alamat: 'Jl. Banjarsari Raya No.48, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Laundry kiloan dan satuan populer di sekitar UNDIP dengan layanan antar-jemput, cuci kering setrika rapi, dan paket ekspres.',
    no_wa: '6285888889926',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Orange+Laundry+Banjarsari+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Point Laundry Tembalang',
    kategori: 'Laundry Kiloan',
    foto_url: 'https://placehold.co/600x400/6D28D9/FFFFFF/png?text=Point+Laundry',
    tarif_dasar: 'Rp 6.500 / kg',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Antar-jemput area Tembalang & sekitar UNDIP dengan penimbangan transparan',
    jam_operasional: '07.30 - 21.00 WIB',
    alamat: 'Jl. Adipati Unus No.2, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Melayani cuci kiloan, bedcover, dan satuan untuk mahasiswa Tembalang dengan foto timbangan transparan dan antar-jemput.',
    no_wa: '6282234272054',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Point+Laundry+Adipati+Unus+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Pak Kris Air Galon & Gas Tembalang',
    kategori: 'Agen Galon & Gas LPG',
    foto_url: 'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Pak+Kris+Galon',
    tarif_dasar: 'Rp 19.000 / galon',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Antar langsung sampai depan kamar kos sekitar UNDIP Tembalang',
    jam_operasional: '07.00 - 21.00 WIB',
    alamat: 'Area Tembalang & Sekitar Kampus UNDIP, Kota Semarang',
    deskripsi:
      'Layanan antar air galon mineral/isi ulang dan tabung gas LPG langganan anak kos di kawasan Tembalang UNDIP.',
    no_wa: '6281325766173',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Agen+Galon+Gas+Tembalang+UNDIP+Semarang',
  },
  {
    nama_tempat: 'Mas-Mas Galon & Gas Tembalang',
    kategori: 'Agen Galon & Gas LPG',
    foto_url: 'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Mas+Galon+Tembalang',
    tarif_dasar: 'Rp 18.000 / galon',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Pesan lewat WhatsApp, diantar ke area kos Tembalang dan sekitarnya',
    jam_operasional: '07.00 - 21.30 WIB',
    alamat: 'Area Banjarsari, Bulusan & Tembalang, Kota Semarang',
    deskripsi:
      'Jasa antar galon air minum dan gas LPG 3 kg / 12 kg untuk kebutuhan harian anak kos sekitar kampus UNDIP.',
    no_wa: '6281320714335',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Galon+Gas+Tembalang+Semarang',
  },
  {
    nama_tempat: 'Bengkel Motor Royan Wijaya',
    kategori: 'Bengkel/Tambal Ban',
    foto_url: 'https://placehold.co/600x400/B45309/FFFFFF/png?text=Bengkel+Royan',
    tarif_dasar: 'Rp 15.000 / layanan',
    antar_jemput: false,
    ketentuan_antar_jemput: null,
    jam_operasional: '08.00 - 18.00 WIB',
    alamat: 'Jl. KH. Sirojudin No.34, Tembalang, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Bengkel motor dan tambal ban strategis di Jl. KH. Sirojudin dekat kos mahasiswa UNDIP, melayani ganti oli, servis rutin, dan perbaikan ringan.',
    no_wa: '6283838796046',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Bengkel+Motor+Royan+Wijaya+Sirojudin+Tembalang',
  },
  {
    nama_tempat: 'Tambal Ban Panggilan Tembalang Sumurboto',
    kategori: 'Bengkel/Tambal Ban',
    foto_url: 'https://placehold.co/600x400/C2410C/FFFFFF/png?text=Tambal+Ban+Panggilan',
    tarif_dasar: 'Rp 25.000 / panggilan',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Layanan darurat panggilan ke lokasi ban bocor sekitar UNDIP & Tembalang',
    jam_operasional: '24 Jam (Panggilan Darurat)',
    alamat: 'Jl. Ngesrep Timur V, Sumurboto, Kec. Banyumanik / Tembalang, Semarang',
    deskripsi:
      'Jasa tambal ban panggilan darurat untuk motor bocor di sekitar kampus UNDIP, Sumurboto, dan kawasan kos Tembalang.',
    no_wa: '6285848952236',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Tambal+Ban+Ngesrep+Timur+V+Sumurboto+Semarang',
  },
  {
    nama_tempat: 'Aisy Catering Harian Semarang',
    kategori: 'Katering Harian',
    foto_url: 'https://placehold.co/600x400/BE123C/FFFFFF/png?text=Aisy+Catering',
    tarif_dasar: 'Rp 15.000 / porsi',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Pengantaran rutin harian ke area kos Banyumanik & Tembalang',
    jam_operasional: '07.00 - 18.00 WIB',
    alamat:
      'Jl. Gaharu Barat Dalam IV No.264, Srondol Wetan, Banyumanik (Sekitar Tembalang)',
    deskripsi:
      'Katering masakan rumahan harian dengan menu berganti setiap hari, cocok untuk langganan makan siang/malam mahasiswa sekitar UNDIP.',
    no_wa: '6285325081321',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Aisy+Catering+Harian+Srondol+Semarang',
  },
  {
    nama_tempat: 'Natural Catering Tembalang',
    kategori: 'Katering Harian',
    foto_url: 'https://placehold.co/600x400/9F1239/FFFFFF/png?text=Natural+Catering',
    tarif_dasar: 'Rp 16.000 / porsi',
    antar_jemput: true,
    ketentuan_antar_jemput:
      'Antar paket katering harian dan nasi box wilayah Tembalang & Kedungmundu',
    jam_operasional: '08.00 - 19.00 WIB',
    alamat: 'Jl. Ketileng Timur I No.71, Kedungmundu, Kec. Tembalang, Kota Semarang',
    deskripsi:
      'Menyediakan paket katering harian anak kos, menu sehat rumahan, dan nasi box untuk acara kampus di area Tembalang.',
    no_wa: '6282133962004',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Natural+Catering+Ketileng+Tembalang+Semarang',
  },
];

async function seedDatabase() {
  const sql = getSql();
  const shouldReset = process.argv.includes('--reset');

  if (shouldReset) {
    await sql`TRUNCATE TABLE jasa_teknis, kebutuhan_harian RESTART IDENTITY`;
    console.log('Tabel jasa_teknis dan kebutuhan_harian dikosongkan (--reset).');
  }

  const existingJasaRows = await sql`SELECT nama_tempat FROM jasa_teknis`;
  const existingJasaNames = new Set(existingJasaRows.map((row) => row.nama_tempat));

  let insertedJasa = 0;
  let skippedJasa = 0;

  for (const item of JASA_TEKNIS_SEED) {
    if (existingJasaNames.has(item.nama_tempat)) {
      skippedJasa += 1;
      continue;
    }

    await sql`
      INSERT INTO jasa_teknis (
        nama_tempat, kategori, foto_url, jam_buka, estimasi_harga, alamat, deskripsi, no_wa, maps_url
      ) VALUES (
        ${item.nama_tempat},
        ${item.kategori},
        ${item.foto_url},
        ${item.jam_buka},
        ${item.estimasi_harga},
        ${item.alamat},
        ${item.deskripsi},
        ${item.no_wa},
        ${item.maps_url}
      )
    `;
    existingJasaNames.add(item.nama_tempat);
    insertedJasa += 1;
  }

  const existingHarianRows = await sql`SELECT nama_tempat FROM kebutuhan_harian`;
  const existingHarianNames = new Set(existingHarianRows.map((row) => row.nama_tempat));

  let insertedHarian = 0;
  let skippedHarian = 0;

  for (const item of KEBUTUHAN_HARIAN_SEED) {
    if (existingHarianNames.has(item.nama_tempat)) {
      skippedHarian += 1;
      continue;
    }

    await sql`
      INSERT INTO kebutuhan_harian (
        nama_tempat, kategori, foto_url, tarif_dasar, antar_jemput, ketentuan_antar_jemput, jam_operasional, alamat, deskripsi, no_wa, maps_url
      ) VALUES (
        ${item.nama_tempat},
        ${item.kategori},
        ${item.foto_url},
        ${item.tarif_dasar},
        ${item.antar_jemput},
        ${item.ketentuan_antar_jemput},
        ${item.jam_operasional},
        ${item.alamat},
        ${item.deskripsi},
        ${item.no_wa},
        ${item.maps_url}
      )
    `;
    existingHarianNames.add(item.nama_tempat);
    insertedHarian += 1;
  }

  const existingUserRows = await sql`SELECT LOWER(email) AS email FROM users`;
  const existingUserEmails = new Set(existingUserRows.map((row) => row.email));

  let insertedUsers = 0;
  let skippedUsers = 0;

  for (const user of USERS_SEED) {
    const normalizedEmail = user.email.toLowerCase();
    if (existingUserEmails.has(normalizedEmail)) {
      skippedUsers += 1;
      continue;
    }

    const passwordHash = hashPassword(user.password);
    await sql`
      INSERT INTO users (
        nama, email, password_hash, kampus_jurusan, area_kos, no_hp, role
      ) VALUES (
        ${user.nama},
        ${normalizedEmail},
        ${passwordHash},
        ${user.kampus_jurusan},
        ${user.area_kos},
        ${user.no_hp},
        ${user.role}
      )
    `;
    existingUserEmails.add(normalizedEmail);
    insertedUsers += 1;
  }

  const [{ count: totalJasa }] = await sql`SELECT COUNT(*)::int AS count FROM jasa_teknis`;
  const [{ count: totalHarian }] = await sql`SELECT COUNT(*)::int AS count FROM kebutuhan_harian`;
  const [{ count: totalUsers }] = await sql`SELECT COUNT(*)::int AS count FROM users`;

  console.log(
    `jasa_teknis: +${insertedJasa} ditambahkan, ${skippedJasa} dilewati (total: ${totalJasa})`
  );
  console.log(
    `kebutuhan_harian: +${insertedHarian} ditambahkan, ${skippedHarian} dilewati (total: ${totalHarian})`
  );
  console.log(
    `users: +${insertedUsers} ditambahkan, ${skippedUsers} dilewati (total: ${totalUsers})`
  );
}

seedDatabase().catch((err) => {
  console.error('Gagal melakukan seeding database:', err.message);
  process.exit(1);
});
