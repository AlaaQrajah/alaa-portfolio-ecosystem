/**
 * Pure helpers for bilingual { en, ar } domain values.
 */
export function createBilingualText(en, ar) {
  const cleanEn = String(en ?? '').trim();
  const cleanAr = String(ar ?? '').trim();
  if (!cleanEn || !cleanAr) {
    throw new Error('Both English and Arabic text values are required');
  }
  return Object.freeze({ en: cleanEn, ar: cleanAr });
}

export function resolveLocalizedText(value, lang = 'en') {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.ar || '';
}
