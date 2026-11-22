require('dotenv').config();
const { getSql } = require('../src/db');

const JASA_TEKNIS_SEED = [
  {
    nama_tempat: 'Dokter Laptop Kampus',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/1E3A8A/FFFFFF/png?text=Dokter+Laptop',
    jam_buka: '09.00 - 21.00 WIB',
    estimasi_harga: 'Rp 50.000 - Rp 300.000',
    alamat: 'Jl. Banjarsari No. 12, Sekitar Kampus',
    deskripsi:
      'Melayani instal ulang OS, pembersihan debu & ganti thermal paste, upgrade SSD/RAM, serta servis hardware laptop ringan.',
    no_wa: '6281234567801',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Dokter+Laptop+Kampus+Banjarsari',
  },
  {
    nama_tempat: 'Klinik HP & Gadget Kampus',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/1D4ED8/FFFFFF/png?text=Klinik+HP',
    jam_buka: '10.00 - 21.30 WIB',
    estimasi_harga: 'Rp 75.000 - Rp 450.000',
    alamat: 'Jl. Sirojudin No. 18, Sekitar Kampus',
    deskripsi:
      'Ganti LCD, baterai, konektor charger, dan perbaikan software Android maupun iPhone dengan estimasi transparan.',
    no_wa: '6281234567802',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Klinik+HP+Gadget+Sirojudin',
  },
  {
    nama_tempat: 'Teknisi Laptop Kilat 24/7',
    kategori: 'Servis Laptop/HP',
    foto_url: 'https://placehold.co/600x400/0F172A/FFFFFF/png?text=Teknisi+Kilat',
    jam_buka: '24 Jam (Janji Temu)',
    estimasi_harga: 'Rp 50.000 - Rp 250.000',
    alamat: 'Jl. Mulawarman Raya No. 7, Sekitar Kampus',
    deskripsi:
      'Penanganan darurat laptop bluescreen, backup data tugas akhir, dan konsultasi rakit PC mahasiswa.',
    no_wa: '6281234567803',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Teknisi+Laptop+Kilat+Mulawarman',
  },
  {
    nama_tempat: 'Print 24 Jam Express',
    kategori: 'Fotokopi/Print 24 Jam',
    foto_url: 'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Print+24+Jam',
    jam_buka: '24 Jam',
    estimasi_harga: 'Rp 500 - Rp 2.000 / lembar',
    alamat: 'Jl. Gondang Raya No. 5, Sekitar Kampus',
    deskripsi:
      'Cetak tugas mendadak, print warna/hitam-putih, fotokopi, scan dokumen, dan jilid mika/spiral 24 jam penuh.',
    no_wa: '6281234567804',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Print+24+Jam+Express+Gondang',
  },
  {
    nama_tempat: 'Copy Center & Jilid Skripsi Nusantara',
    kategori: 'Fotokopi/Print 24 Jam',
    foto_url: 'https://placehold.co/600x400/0E7490/FFFFFF/png?text=Copy+Center+Skripsi',
    jam_buka: '06.30 - 23.00 WIB',
    estimasi_harga: 'Rp 300 - Rp 35.000 / paket',
    alamat: 'Jl. Ngesrep Timur V No. 14, Sekitar Kampus',
    deskripsi:
      'Spesialis cetak dan jilid hardcover/softcover skripsi, cetak poster A3, serta laminating cepat.',
    no_wa: '6281234567805',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Copy+Center+Skripsi+Ngesrep',
  },
  {
    nama_tempat: 'ATK & Perlengkapan Kuliah Sejahtera',
    kategori: 'Toko Alat Tulis',
    foto_url: 'https://placehold.co/600x400/047857/FFFFFF/png?text=ATK+Sejahtera',
    jam_buka: '07.30 - 21.00 WIB',
    estimasi_harga: 'Rp 2.500 - Rp 75.000',
    alamat: 'Jl. Prof. Soedarto No. 22, Sekitar Kampus',
    deskripsi:
      'Menyediakan kertas A4/F4, map laporan, binder, pulpen teknis, tinta printer, dan perlengkapan ujian.',
    no_wa: '6281234567806',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Toko+Alat+Tulis+Sejahtera+Soedarto',
  },
  {
    nama_tempat: 'Koperasi Alat Tulis Mahasiswa',
    kategori: 'Toko Alat Tulis',
    foto_url: 'https://placehold.co/600x400/065F46/FFFFFF/png?text=Koperasi+ATK',
    jam_buka: '08.00 - 17.00 WIB',
    estimasi_harga: 'Rp 2.000 - Rp 50.000',
    alamat: 'Kompleks Gerbang Utama Kampus No. 2',
    deskripsi:
      'Alat tulis kuliah harga mahasiswa, buku catatan, kalkulator ilmiah, dan perlengkapan praktikum.',
    no_wa: '6281234567807',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Koperasi+Alat+Tulis+Mahasiswa+Kampus',
  },
];

const KEBUTUHAN_HARIAN_SEED = [
  {
    nama_tempat: 'Laundry Kilat Anak Kos',
    kategori: 'Laundry Kiloan',
    foto_url: 'https://placehold.co/600x400/4338CA/FFFFFF/png?text=Laundry+Kilat',
    tarif_dasar: 'Rp 6.000 / kg',
    antar_jemput: true,
    ketentuan_antar_jemput: 'Gratis antar-jemput radius 1.5 km, minimal 3 kg',
    jam_operasional: '07.00 - 21.00 WIB',
    alamat: 'Jl. Mulawarman Selatan No. 8',
    deskripsi:
      'Cuci kering setrika wangi dan rapi. Tersedia paket reguler 2 hari, kilat 1 hari, dan ekspres 6 jam.',
    no_wa: '6281234567808',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Laundry+Kilat+Anak+Kos+Mulawarman',
  },
  {
    nama_tempat: 'Laundry Self-Service 24 Jam',
    kategori: 'Laundry Kiloan',
    foto_url: 'https://placehold.co/600x400/6D28D9/FFFFFF/png?text=Laundry+24+Jam',
    tarif_dasar: 'Rp 10.000 / mesin (7 kg)',
    antar_jemput: false,
    ketentuan_antar_jemput: null,
    jam_operasional: '24 Jam',
    alamat: 'Jl. Banjarsari Selatan No. 19',
    deskripsi:
      'Mesin cuci dan pengering koin/QRIS mandiri, cocok untuk cuci malam hari atau saat butuh baju kering cepat.',
    no_wa: '6281234567809',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Laundry+Self+Service+24+Jam+Banjarsari',
  },
  {
    nama_tempat: 'Agen Galon & Gas Berkah',
    kategori: 'Agen Galon & Gas LPG',
    foto_url: 'https://placehold.co/600x400/0284C7/FFFFFF/png?text=Agen+Galon+Berkah',
    tarif_dasar: 'Rp 19.000 / galon',
    antar_jemput: true,
    ketentuan_antar_jemput: 'Antar sampai depan kamar kos tanpa biaya tambahan',
    jam_operasional: '06.30 - 22.00 WIB',
    alamat: 'Jl. Sirojudin No. 20',
    deskripsi:
      'Menyediakan air galon bermerek (Aqua/Le Minerale), isi ulang RO, dan gas LPG 3 kg / 12 kg.',
    no_wa: '6281234567810',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Agen+Galon+Gas+Berkah+Sirojudin',
  },
  {
    nama_tempat: 'Depot Air Isi Ulang Segar Kampus',
    kategori: 'Agen Galon & Gas LPG',
    foto_url: 'https://placehold.co/600x400/0369A1/FFFFFF/png?text=Depot+Air+Segar',
    tarif_dasar: 'Rp 6.000 / galon',
    antar_jemput: true,
    ketentuan_antar_jemput: 'Gratis antar area kos sekitar kampus, minimal 2 galon',
    jam_operasional: '07.00 - 21.00 WIB',
    alamat: 'Jl. Gondang Barat No. 11',
    deskripsi:
      'Air minum isi ulang filtrasi RO + UV higienis dengan layanan pesan cepat via WhatsApp.',
    no_wa: '6281234567811',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Depot+Air+Isi+Ulang+Segar+Gondang',
  },
  {
    nama_tempat: 'Tambal Ban & Servis Motor Pak Budi',
    kategori: 'Bengkel/Tambal Ban',
    foto_url: 'https://placehold.co/600x400/B45309/FFFFFF/png?text=Tambal+Ban+Pak+Budi',
    tarif_dasar: 'Rp 15.000 / ban',
    antar_jemput: false,
    ketentuan_antar_jemput: null,
    jam_operasional: '07.00 - 23.00 WIB',
    alamat: 'Jl. Prof. Soedarto No. 3',
    deskripsi:
      'Tambal ban tubeless maupun ban dalam, isi angin nitrogen, ganti oli, dan servis ringan motor harian.',
    no_wa: '6281234567812',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Tambal+Ban+Servis+Motor+Soedarto',
  },
  {
    nama_tempat: 'Bengkel Panggilan Motor Kampus',
    kategori: 'Bengkel/Tambal Ban',
    foto_url: 'https://placehold.co/600x400/C2410C/FFFFFF/png?text=Bengkel+Panggilan',
    tarif_dasar: 'Rp 25.000 / panggilan',
    antar_jemput: true,
    ketentuan_antar_jemput: 'Layanan mekanik panggilan ke area kos/kampus radius 3 km',
    jam_operasional: '08.00 - 22.00 WIB',
    alamat: 'Jl. Ngesrep Barat No. 15',
    deskripsi:
      'Penanganan darurat motor mogok di kos, ganti aki, tambal ban panggilan, dan servis berkala.',
    no_wa: '6281234567813',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Bengkel+Panggilan+Motor+Ngesrep',
  },
  {
    nama_tempat: 'Katering Harian Anak Kos Bu Sari',
    kategori: 'Katering Harian',
    foto_url: 'https://placehold.co/600x400/BE123C/FFFFFF/png?text=Katering+Bu+Sari',
    tarif_dasar: 'Rp 15.000 / porsi',
    antar_jemput: true,
    ketentuan_antar_jemput: 'Gratis antar makan siang (11.30 WIB) & malam (18.00 WIB) ke kos',
    jam_operasional: '08.00 - 19.00 WIB',
    alamat: 'Jl. Banjarsari Tengah No. 6',
    deskripsi:
      'Paket makan siang dan malam rumahan bergizi untuk mahasiswa, bisa langganan mingguan atau harian.',
    no_wa: '6281234567814',
    maps_url: 'https://www.google.com/maps/search/?api=1&query=Katering+Harian+Anak+Kos+Banjarsari',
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

  const [{ count: totalJasa }] = await sql`SELECT COUNT(*)::int AS count FROM jasa_teknis`;
  const [{ count: totalHarian }] = await sql`SELECT COUNT(*)::int AS count FROM kebutuhan_harian`;

  console.log(
    `jasa_teknis: +${insertedJasa} ditambahkan, ${skippedJasa} dilewati (total: ${totalJasa})`
  );
  console.log(
    `kebutuhan_harian: +${insertedHarian} ditambahkan, ${skippedHarian} dilewati (total: ${totalHarian})`
  );
}

seedDatabase().catch((err) => {
  console.error('Gagal melakukan seeding database:', err.message);
  process.exit(1);
});
