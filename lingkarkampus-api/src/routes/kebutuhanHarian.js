const express = require('express');
const {
  parsePositiveIntId,
  findMissingFields,
  isValidWhatsApp,
  parseOptionalBoolean,
} = require('../utils/validation');

const REQUIRED_FIELDS = [
  'nama_tempat',
  'kategori',
  'foto_url',
  'tarif_dasar',
  'jam_operasional',
  'alamat',
  'deskripsi',
  'no_wa',
  'maps_url',
];

function createKebutuhanHarianRouter(getSql) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      const antarJemputFilter = parseOptionalBoolean(req.query.antar_jemput);
      if (antarJemputFilter === 'invalid') {
        return res.status(400).json({
          success: false,
          message: 'Parameter antar_jemput harus bernilai true atau false',
        });
      }

      const sql = getSql();
      const searchRaw = typeof req.query.search === 'string' ? req.query.search.trim() : '';
      const kategoriRaw = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';
      const searchPattern = searchRaw ? `%${searchRaw}%` : null;
      const kategoriFilter = kategoriRaw || null;

      const rows = await sql`
        SELECT *
        FROM kebutuhan_harian
        WHERE (${searchPattern}::text IS NULL OR nama_tempat ILIKE ${searchPattern} OR deskripsi ILIKE ${searchPattern} OR alamat ILIKE ${searchPattern})
          AND (${kategoriFilter}::text IS NULL OR LOWER(kategori) = LOWER(${kategoriFilter}))
          AND (${antarJemputFilter}::boolean IS NULL OR antar_jemput = ${antarJemputFilter})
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
        FROM kebutuhan_harian
        WHERE id = ${id}
      `;

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Data kebutuhan harian tidak ditemukan',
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

      const parsedAntarJemput = parseOptionalBoolean(req.body.antar_jemput);
      if (parsedAntarJemput === 'invalid') {
        return res.status(400).json({
          success: false,
          message: 'Field antar_jemput harus bernilai boolean (true/false)',
        });
      }
      const antarJemput = parsedAntarJemput === null ? false : parsedAntarJemput;

      const ketentuanRaw = req.body.ketentuan_antar_jemput;
      const ketentuanAntarJemput =
        ketentuanRaw !== undefined && ketentuanRaw !== null && String(ketentuanRaw).trim() !== ''
          ? String(ketentuanRaw).trim()
          : null;

      const sql = getSql();
      const rows = await sql`
        INSERT INTO kebutuhan_harian (
          nama_tempat,
          kategori,
          foto_url,
          tarif_dasar,
          antar_jemput,
          ketentuan_antar_jemput,
          jam_operasional,
          alamat,
          deskripsi,
          no_wa,
          maps_url
        ) VALUES (
          ${String(req.body.nama_tempat).trim()},
          ${String(req.body.kategori).trim()},
          ${String(req.body.foto_url).trim()},
          ${String(req.body.tarif_dasar).trim()},
          ${antarJemput},
          ${ketentuanAntarJemput},
          ${String(req.body.jam_operasional).trim()},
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

module.exports = { createKebutuhanHarianRouter };
