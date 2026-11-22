/**
 * Mem-parsing parameter ID agar hanya menerima bilangan bulat positif.
 */
function parsePositiveIntId(rawId) {
  const str = String(rawId ?? '').trim();
  if (!/^\d+$/.test(str)) {
    return null;
  }
  const parsed = Number(str);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

/**
 * Mengembalikan daftar field wajib yang kosong atau tidak ada di request body.
 */
function findMissingFields(body, requiredFields) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return [...requiredFields];
  }
  return requiredFields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === '';
  });
}

/**
 * Memvalidasi nomor WhatsApp berawalan 62 tanpa '+' atau spasi.
 */
function isValidWhatsApp(noWa) {
  if (noWa === undefined || noWa === null) {
    return false;
  }
  return /^62\d{8,15}$/.test(String(noWa).trim());
}

/**
 * Mengonversi nilai opsional menjadi boolean, null (jika kosong), atau 'invalid'.
 */
function parseOptionalBoolean(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  if (typeof value === 'boolean') {
    return value;
  }
  const normalized = String(value).trim().toLowerCase();
  if (normalized === 'true') {
    return true;
  }
  if (normalized === 'false') {
    return false;
  }
  return 'invalid';
}

module.exports = {
  parsePositiveIntId,
  findMissingFields,
  isValidWhatsApp,
  parseOptionalBoolean,
};
