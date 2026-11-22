const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { getSql: realGetSql } = require('../src/db');

function createMockSql() {
  const jasaTeknisRows = [
    {
      id: 1,
      nama_tempat: 'Dokter Laptop Kampus',
      kategori: 'Servis Laptop/HP',
      foto_url: 'https://example.com/laptop.jpg',
      jam_buka: '09.00 - 21.00 WIB',
      estimasi_harga: 'Rp 50.000 - Rp 300.000',
      alamat: 'Jl. Banjarsari No. 12, Tembalang',
      deskripsi: 'Instal ulang, ganti thermal paste, upgrade SSD.',
      no_wa: '6281234567890',
      maps_url: 'https://maps.app.goo.gl/contoh1',
      created_at: '2026-11-14T10:00:00.000Z',
    },
    {
      id: 2,
      nama_tempat: 'Print 24 Jam Express',
      kategori: 'Fotokopi/Print 24 Jam',
      foto_url: 'https://example.com/print.jpg',
      jam_buka: '24 Jam',
      estimasi_harga: 'Rp 500 - Rp 2.000 / lembar',
      alamat: 'Jl. Gondang Raya No. 5, Tembalang',
      deskripsi: 'Cetak tugas dan jilid skripsi 24 jam.',
      no_wa: '6289876543210',
      maps_url: 'https://maps.app.goo.gl/contoh2',
      created_at: '2026-11-14T11:00:00.000Z',
    },
  ];

  const kebutuhanHarianRows = [
    {
      id: 1,
      nama_tempat: 'Laundry Kilat Anak Kos',
      kategori: 'Laundry Kiloan',
      foto_url: 'https://example.com/laundry.jpg',
      tarif_dasar: 'Rp 6.000 / kg',
      antar_jemput: true,
      ketentuan_antar_jemput: 'Gratis antar radius 1.5 km',
      jam_operasional: '07.00 - 21.00 WIB',
      alamat: 'Jl. Mulawarman Selatan No. 8',
      deskripsi: 'Cuci kering setrika reguler dan ekspres.',
      no_wa: '6281122334455',
      maps_url: 'https://maps.app.goo.gl/contoh3',
      created_at: '2026-11-14T10:00:00.000Z',
    },
    {
      id: 2,
      nama_tempat: 'Tambal Ban Pak Budi',
      kategori: 'Bengkel/Tambal Ban',
      foto_url: 'https://example.com/bengkel.jpg',
      tarif_dasar: 'Rp 15.000 / ban',
      antar_jemput: false,
      ketentuan_antar_jemput: null,
      jam_operasional: '07.00 - 23.00 WIB',
      alamat: 'Jl. Prof. Soedarto No. 3',
      deskripsi: 'Tambal ban tubeless dan ganti oli motor.',
      no_wa: '6281399887766',
      maps_url: 'https://maps.app.goo.gl/contoh4',
      created_at: '2026-11-14T12:00:00.000Z',
    },
  ];

  return async function mockSql(strings, ...values) {
    const query = strings.join(' ').replace(/\s+/g, ' ').trim();

    if (query.startsWith('SELECT 1 AS ok')) {
      return [{ ok: 1 }];
    }

    if (query.includes('FROM jasa_teknis') && query.includes('WHERE id =')) {
      const id = values[0];
      return jasaTeknisRows.filter((item) => item.id === id);
    }

    if (query.includes('FROM jasa_teknis')) {
      const searchPattern = values[0];
      const kategoriFilter = values[4];
      const keyword = searchPattern ? searchPattern.replace(/%/g, '').toLowerCase() : null;

      return jasaTeknisRows.filter((item) => {
        const matchSearch =
          !keyword ||
          item.nama_tempat.toLowerCase().includes(keyword) ||
          item.deskripsi.toLowerCase().includes(keyword) ||
          item.alamat.toLowerCase().includes(keyword);
        const matchKategori =
          !kategoriFilter || item.kategori.toLowerCase() === kategoriFilter.toLowerCase();
        return matchSearch && matchKategori;
      });
    }

    if (query.startsWith('INSERT INTO jasa_teknis')) {
      const newItem = {
        id: jasaTeknisRows.length + 1,
        nama_tempat: values[0],
        kategori: values[1],
        foto_url: values[2],
        jam_buka: values[3],
        estimasi_harga: values[4],
        alamat: values[5],
        deskripsi: values[6],
        no_wa: values[7],
        maps_url: values[8],
        created_at: new Date().toISOString(),
      };
      jasaTeknisRows.push(newItem);
      return [newItem];
    }

    if (query.includes('FROM kebutuhan_harian') && query.includes('WHERE id =')) {
      const id = values[0];
      return kebutuhanHarianRows.filter((item) => item.id === id);
    }

    if (query.includes('FROM kebutuhan_harian')) {
      const searchPattern = values[0];
      const kategoriFilter = values[4];
      const antarJemputFilter = values[6];
      const keyword = searchPattern ? searchPattern.replace(/%/g, '').toLowerCase() : null;

      return kebutuhanHarianRows.filter((item) => {
        const matchSearch =
          !keyword ||
          item.nama_tempat.toLowerCase().includes(keyword) ||
          item.deskripsi.toLowerCase().includes(keyword) ||
          item.alamat.toLowerCase().includes(keyword);
        const matchKategori =
          !kategoriFilter || item.kategori.toLowerCase() === kategoriFilter.toLowerCase();
        const matchAntarJemput =
          antarJemputFilter === null || item.antar_jemput === antarJemputFilter;
        return matchSearch && matchKategori && matchAntarJemput;
      });
    }

    if (query.startsWith('INSERT INTO kebutuhan_harian')) {
      const newItem = {
        id: kebutuhanHarianRows.length + 1,
        nama_tempat: values[0],
        kategori: values[1],
        foto_url: values[2],
        tarif_dasar: values[3],
        antar_jemput: values[4],
        ketentuan_antar_jemput: values[5],
        jam_operasional: values[6],
        alamat: values[7],
        deskripsi: values[8],
        no_wa: values[9],
        maps_url: values[10],
        created_at: new Date().toISOString(),
      };
      kebutuhanHarianRows.push(newItem);
      return [newItem];
    }

    throw new Error(`Query tidak dikenali di mockSql: ${query}`);
  };
}

describe('LingkarKampus API', () => {
  let server;
  let baseUrl;

  before(async () => {
    const mockSql = createMockSql();
    const app = createApp({ getSql: () => mockSql });
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const address = server.address();
        baseUrl = `http://127.0.0.1:${address.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET / mengembalikan informasi API', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.endpoints));
  });

  it('GET /api/health mengembalikan status database connected', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.database, 'connected');
  });

  it('GET /api/jasa-teknis mendukung list penuh, search, dan filter kategori', async () => {
    const resAll = await fetch(`${baseUrl}/api/jasa-teknis`);
    assert.equal(resAll.status, 200);
    const allBody = await resAll.json();
    assert.equal(allBody.success, true);
    assert.equal(allBody.data.length, 2);

    const resSearch = await fetch(`${baseUrl}/api/jasa-teknis?search=gondang`);
    const searchBody = await resSearch.json();
    assert.equal(resSearch.status, 200);
    assert.equal(searchBody.data.length, 1);
    assert.equal(searchBody.data[0].nama_tempat, 'Print 24 Jam Express');

    const resKategori = await fetch(
      `${baseUrl}/api/jasa-teknis?kategori=${encodeURIComponent('Servis Laptop/HP')}`
    );
    const kategoriBody = await resKategori.json();
    assert.equal(resKategori.status, 200);
    assert.equal(kategoriBody.data.length, 1);
    assert.equal(kategoriBody.data[0].id, 1);
  });

  it('GET /api/jasa-teknis/:id mengembalikan 200, 404, atau 400 sesuai ID', async () => {
    const okRes = await fetch(`${baseUrl}/api/jasa-teknis/1`);
    assert.equal(okRes.status, 200);
    const okBody = await okRes.json();
    assert.equal(okBody.data.nama_tempat, 'Dokter Laptop Kampus');

    const notFoundRes = await fetch(`${baseUrl}/api/jasa-teknis/999`);
    assert.equal(notFoundRes.status, 404);
    const notFoundBody = await notFoundRes.json();
    assert.equal(notFoundBody.success, false);

    const badIdRes = await fetch(`${baseUrl}/api/jasa-teknis/abc`);
    assert.equal(badIdRes.status, 400);
    const badIdBody = await badIdRes.json();
    assert.equal(badIdBody.success, false);
  });

  it('POST /api/jasa-teknis mengembalikan 201 jika valid dan 400 jika invalid', async () => {
    const missingRes = await fetch(`${baseUrl}/api/jasa-teknis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama_tempat: 'Tempat Kurang Lengkap' }),
    });
    assert.equal(missingRes.status, 400);
    const missingBody = await missingRes.json();
    assert.equal(missingBody.success, false);
    assert.equal(missingBody.message, 'Field wajib belum lengkap');

    const badWaRes = await fetch(`${baseUrl}/api/jasa-teknis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama_tempat: 'ATK Sejahtera',
        kategori: 'Toko Alat Tulis',
        foto_url: 'https://example.com/atk.jpg',
        jam_buka: '08.00 - 20.00 WIB',
        estimasi_harga: 'Rp 2.000 - Rp 50.000',
        alamat: 'Jl. Ngesrep Timur No. 9',
        deskripsi: 'Alat tulis lengkap untuk mahasiswa.',
        no_wa: '081234567890',
        maps_url: 'https://maps.app.goo.gl/atk',
      }),
    });
    assert.equal(badWaRes.status, 400);

    const validRes = await fetch(`${baseUrl}/api/jasa-teknis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama_tempat: 'ATK Sejahtera',
        kategori: 'Toko Alat Tulis',
        foto_url: 'https://example.com/atk.jpg',
        jam_buka: '08.00 - 20.00 WIB',
        estimasi_harga: 'Rp 2.000 - Rp 50.000',
        alamat: 'Jl. Ngesrep Timur No. 9',
        deskripsi: 'Alat tulis lengkap untuk mahasiswa.',
        no_wa: '6281234567890',
        maps_url: 'https://maps.app.goo.gl/atk',
      }),
    });
    assert.equal(validRes.status, 201);
    const validBody = await validRes.json();
    assert.equal(validBody.success, true);
    assert.equal(validBody.data.id, 3);
    assert.equal(validBody.data.nama_tempat, 'ATK Sejahtera');
  });

  it('GET /api/kebutuhan-harian mendukung list penuh, filter antar_jemput, dan validasi parameter', async () => {
    const resAll = await fetch(`${baseUrl}/api/kebutuhan-harian`);
    assert.equal(resAll.status, 200);
    const allBody = await resAll.json();
    assert.equal(allBody.data.length, 2);

    const resDelivery = await fetch(`${baseUrl}/api/kebutuhan-harian?antar_jemput=true`);
    assert.equal(resDelivery.status, 200);
    const deliveryBody = await resDelivery.json();
    assert.equal(deliveryBody.data.length, 1);
    assert.equal(deliveryBody.data[0].nama_tempat, 'Laundry Kilat Anak Kos');

    const badParamRes = await fetch(`${baseUrl}/api/kebutuhan-harian?antar_jemput=ya`);
    assert.equal(badParamRes.status, 400);
  });

  it('GET /api/kebutuhan-harian/:id mengembalikan 200, 404, atau 400 sesuai ID', async () => {
    const okRes = await fetch(`${baseUrl}/api/kebutuhan-harian/1`);
    assert.equal(okRes.status, 200);
    const okBody = await okRes.json();
    assert.equal(okBody.data.nama_tempat, 'Laundry Kilat Anak Kos');

    const notFoundRes = await fetch(`${baseUrl}/api/kebutuhan-harian/999`);
    assert.equal(notFoundRes.status, 404);

    const badIdRes = await fetch(`${baseUrl}/api/kebutuhan-harian/0`);
    assert.equal(badIdRes.status, 400);
  });

  it('POST /api/kebutuhan-harian mengembalikan 201 jika valid dan 400 jika invalid', async () => {
    const missingRes = await fetch(`${baseUrl}/api/kebutuhan-harian`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama_tempat: 'Kosong' }),
    });
    assert.equal(missingRes.status, 400);

    const validRes = await fetch(`${baseUrl}/api/kebutuhan-harian`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama_tempat: 'Agen Galon & Gas Berkah',
        kategori: 'Agen Galon & Gas LPG',
        foto_url: 'https://example.com/galon.jpg',
        tarif_dasar: 'Rp 19.000 / galon',
        antar_jemput: true,
        ketentuan_antar_jemput: 'Antar sampai kamar kos',
        jam_operasional: '06.30 - 22.00 WIB',
        alamat: 'Jl. Sirojudin No. 20',
        deskripsi: 'Air galon isi ulang dan gas LPG.',
        no_wa: '6285566778899',
        maps_url: 'https://maps.app.goo.gl/contoh4',
      }),
    });
    assert.equal(validRes.status, 201);
    const validBody = await validRes.json();
    assert.equal(validBody.success, true);
    assert.equal(validBody.data.antar_jemput, true);
    assert.equal(validBody.data.ketentuan_antar_jemput, 'Antar sampai kamar kos');
  });

  it('Mengembalikan 404 untuk endpoint yang tidak dikenal', async () => {
    const res = await fetch(`${baseUrl}/api/tidak-ada`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
  });
});

describe('LingkarKampus API Error & Health States', () => {
  it('GET /api/health mengembalikan 503 saat DATABASE_URL tidak dikonfigurasi', async () => {
    const previousUrl = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;

    const app = createApp({ getSql: realGetSql });
    const server = await new Promise((resolve) => {
      const s = app.listen(0, () => resolve(s));
    });

    try {
      const port = server.address().port;
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      assert.equal(res.status, 503);
      const body = await res.json();
      assert.equal(body.success, false);
      assert.equal(body.database, 'disconnected');
    } finally {
      if (previousUrl !== undefined) {
        process.env.DATABASE_URL = previousUrl;
      }
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('Mengembalikan 500 saat query database melempar error', async () => {
    const failingSql = async () => {
      throw new Error('Koneksi DB gagal');
    };

    const app = createApp({ getSql: () => failingSql });
    const server = await new Promise((resolve) => {
      const s = app.listen(0, () => resolve(s));
    });

    try {
      const port = server.address().port;
      const res = await fetch(`http://127.0.0.1:${port}/api/jasa-teknis`);
      assert.equal(res.status, 500);
      const body = await res.json();
      assert.equal(body.success, false);
      assert.equal(body.message, 'Terjadi kesalahan pada server');
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
