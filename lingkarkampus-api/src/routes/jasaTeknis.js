const express = require('express');
const {
  parsePositiveIntId,
  findMissingFields,
  isValidWhatsApp,
} = require('../utils/validation');

const REQUIRED_FIELDS = [
  'nama_tempat',
  'kategori',
  'foto_url',
  'jam_buka',
  'estimasi_harga',
  'alamat',
  'deskripsi',
  'no_wa',
  'maps_url',
];

function createJasaTeknisRouter(getSql) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      const sql = getSql();
      const searchRaw = typeof req.query.search === 'string' ? req.query.search.trim() : '';
      const kategoriRaw = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';
      const searchPattern = searchRaw ? `%${searchRaw}%` : null;
      const kategoriFilter = kategoriRaw || null;

      const rows = await sql`
        SELECT *
        FROM jasa_teknis
        WHERE (${searchPattern}::text IS NULL OR nama_tempat ILIKE ${searchPattern} OR deskripsi ILIKE ${searchPattern} OR alamat ILIKE ${searchPattern})
          AND (${kategoriFilter}::text IS NULL OR LOWER(kategori) = LOWER(${kategoriFilter}))
        ORDER BY id ASC
      `;

      return res.status(200).json({
        success: true,
        data: rows,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const id = parsePositiveIntId(req.params.id);
      if (id === null) {
        return res.status(400).json({
          success: false,
          message: 'ID tidak valid',
        });
      }

      const sql = getSql();
      const rows = await sql`
        SELECT *
        FROM jasa_teknis
        WHERE id = ${id}
      `;

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Data jasa teknis tidak ditemukan',
        });
      }

      return res.status(200).json({
        success: true,
        data: rows[0],
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const missing = findMissingFields(req.body, REQUIRED_FIELDS);
      if (missing.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Field wajib belum lengkap',
          missing,
        });
      }

      const noWa = String(req.body.no_wa).trim();
      if (!isValidWhatsApp(noWa)) {
        return res.status(400).json({
          success: false,
          message: 'Format no_wa harus diawali 62 tanpa spasi atau tanda +',
        });
      }

      const sql = getSql();
      const rows = await sql`
        INSERT INTO jasa_teknis (
          nama_tempat,
          kategori,
          foto_url,
          jam_buka,
          estimasi_harga,
          alamat,
          deskripsi,
          no_wa,
          maps_url
        ) VALUES (
          ${String(req.body.nama_tempat).trim()},
          ${String(req.body.kategori).trim()},
          ${String(req.body.foto_url).trim()},
          ${String(req.body.jam_buka).trim()},
          ${String(req.body.estimasi_harga).trim()},
          ${String(req.body.alamat).trim()},
          ${String(req.body.deskripsi).trim()},
          ${noWa},
          ${String(req.body.maps_url).trim()}
        )
        RETURNING *
      `;

      return res.status(201).json({
        success: true,
        data: rows[0],
      });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = { createJasaTeknisRouter };
