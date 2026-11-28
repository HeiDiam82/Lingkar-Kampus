const express = require('express');
const { findMissingFields } = require('../utils/validation');
const {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
  sanitizeUser,
} = require('../utils/auth');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createAuthRouter(getSql) {
  const router = express.Router();

  router.post('/login', async (req, res, next) => {
    try {
      const missing = findMissingFields(req.body, ['email', 'password']);
      if (missing.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Email dan password wajib diisi',
          missing,
        });
      }

      const email = String(req.body.email).trim().toLowerCase();
      const password = String(req.body.password);

      const sql = getSql();
      const rows = await sql`
        SELECT *
        FROM users
        WHERE LOWER(email) = LOWER(${email})
      `;

      if (rows.length === 0 || !verifyPassword(password, rows[0].password_hash)) {
        return res.status(401).json({
          success: false,
          message: 'Email atau password salah',
        });
      }

      const user = sanitizeUser(rows[0]);
      const token = signSessionToken(user);

      return res.status(200).json({
        success: true,
        data: {
          token,
          user,
        },
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/register', async (req, res, next) => {
    try {
      const missing = findMissingFields(req.body, ['nama', 'email', 'password']);
      if (missing.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Nama, email, dan password wajib diisi',
          missing,
        });
      }

      const nama = String(req.body.nama).trim();
      const email = String(req.body.email).trim().toLowerCase();
      const password = String(req.body.password);

      if (!EMAIL_REGEX.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Format email tidak valid',
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password minimal 6 karakter',
        });
      }

      const kampusJurusan =
        req.body.kampus_jurusan && String(req.body.kampus_jurusan).trim()
          ? String(req.body.kampus_jurusan).trim()
          : 'Mahasiswa UNDIP';
      const areaKos =
        req.body.area_kos && String(req.body.area_kos).trim()
          ? String(req.body.area_kos).trim()
          : 'Tembalang, Semarang';
      const noHp =
        req.body.no_hp && String(req.body.no_hp).trim()
          ? String(req.body.no_hp).trim()
          : '';

      const sql = getSql();
      const existing = await sql`
        SELECT id
        FROM users
        WHERE LOWER(email) = LOWER(${email})
      `;

      if (existing.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'Email sudah terdaftar',
        });
      }

      const passwordHash = hashPassword(password);
      const inserted = await sql`
        INSERT INTO users (
          nama,
          email,
          password_hash,
          kampus_jurusan,
          area_kos,
          no_hp,
          role
        ) VALUES (
          ${nama},
          ${email},
          ${passwordHash},
          ${kampusJurusan},
          ${areaKos},
          ${noHp},
          'mahasiswa'
        )
        RETURNING *
      `;

      const user = sanitizeUser(inserted[0]);
      const token = signSessionToken(user);

      return res.status(201).json({
        success: true,
        data: {
          token,
          user,
        },
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/me', async (req, res, next) => {
    try {
      const authHeader = String(req.headers.authorization || '');
      const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
      const decoded = verifySessionToken(token);

      if (!decoded) {
        return res.status(401).json({
          success: false,
          message: 'Sesi tidak valid atau sudah kedaluwarsa',
        });
      }

      const sql = getSql();
      const rows = await sql`
        SELECT *
        FROM users
        WHERE id = ${decoded.sub}
      `;

      if (rows.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Pengguna tidak ditemukan',
        });
      }

      return res.status(200).json({
        success: true,
        data: sanitizeUser(rows[0]),
      });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = { createAuthRouter };
