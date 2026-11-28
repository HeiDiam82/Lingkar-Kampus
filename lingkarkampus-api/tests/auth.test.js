const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { hashPassword } = require('../src/utils/auth');

function createAuthMockSql() {
  const userRows = [
    {
      id: 1,
      nama: 'Farrel Mahasiswa',
      email: 'mahasiswa@undip.ac.id',
      password_hash: hashPassword('mahasiswa123'),
      kampus_jurusan: 'Teknik Komputer - UNDIP',
      area_kos: 'Jl. Banjarsari, Tembalang',
      no_hp: '081234567890',
      role: 'mahasiswa',
      created_at: '2026-11-28T06:00:00.000Z',
    },
  ];

  return async function mockSql(strings, ...values) {
    const query = strings.join(' ').replace(/\s+/g, ' ').trim();

    if (query.includes('FROM users') && query.includes('LOWER(email)')) {
      const targetEmail = String(values[0]).toLowerCase();
      return userRows.filter((u) => u.email.toLowerCase() === targetEmail);
    }

    if (query.includes('FROM users') && query.includes('WHERE id =')) {
      const targetId = values[0];
      return userRows.filter((u) => u.id === targetId);
    }

    if (query.startsWith('INSERT INTO users')) {
      const newUser = {
        id: userRows.length + 1,
        nama: values[0],
        email: values[1],
        password_hash: values[2],
        kampus_jurusan: values[3],
        area_kos: values[4],
        no_hp: values[5],
        role: 'mahasiswa',
        created_at: new Date().toISOString(),
      };
      userRows.push(newUser);
      return [newUser];
    }

    throw new Error(`Query tidak dikenali di authMockSql: ${query}`);
  };
}

describe('LingkarKampus Auth API', () => {
  let server;
  let baseUrl;

  before(async () => {
    const mockSql = createAuthMockSql();
    const app = createApp({ getSql: () => mockSql, disableRequestLog: true });
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('POST /api/auth/login berhasil dengan akun valid dan mengembalikan token tanpa password_hash', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'mahasiswa@undip.ac.id',
        password: 'mahasiswa123',
      }),
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.data.token);
    assert.equal(body.data.user.email, 'mahasiswa@undip.ac.id');
    assert.equal(body.data.user.password_hash, undefined);
  });

  it('POST /api/auth/login mengembalikan 401 untuk password salah', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'mahasiswa@undip.ac.id',
        password: 'salahpassword',
      }),
    });
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('POST /api/auth/register membuat akun baru (201) dan menolak duplikat email (409)', async () => {
    const createRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama: 'Budi UNDIP',
        email: 'budi@undip.ac.id',
        password: 'password123',
        kampus_jurusan: 'Teknik Elektro - UNDIP',
      }),
    });
    assert.equal(createRes.status, 201);
    const createBody = await createRes.json();
    assert.equal(createBody.success, true);
    assert.ok(createBody.data.token);
    assert.equal(createBody.data.user.email, 'budi@undip.ac.id');

    const dupRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama: 'Budi Duplikat',
        email: 'budi@undip.ac.id',
        password: 'password123',
      }),
    });
    assert.equal(dupRes.status, 409);
  });

  it('GET /api/auth/me memverifikasi Bearer token (200) dan menolak token invalid (401)', async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'mahasiswa@undip.ac.id',
        password: 'mahasiswa123',
      }),
    });
    const { data } = await loginRes.json();

    const meRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${data.token}` },
    });
    assert.equal(meRes.status, 200);
    const meBody = await meRes.json();
    assert.equal(meBody.data.email, 'mahasiswa@undip.ac.id');

    const unauthRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: 'Bearer token-palsu' },
    });
    assert.equal(unauthRes.status, 401);
  });
});
