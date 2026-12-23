import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Safely picks localized value from a bilingual { en, ar } object.
 */
export function pickLocalized(value, lang = 'en') {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.ar || '';
}

/**
 * Converts a phone number string into a clean https://wa.me/<digits> URL.
 */
export function buildWhatsAppUrl(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

/**
 * Dynamically adapts Tailwind responsive grid columns (0px -> 1440px+) to the
 * actual item count so filtered/added cards always fill rows without empty tracks.
 */
export function getDynamicResponsiveGridClass(count = 0) {
  if (count <= 1) {
    return 'grid-cols-1 max-w-xl mx-auto';
  }
  if (count === 2) {
    return 'grid-cols-1 xs:grid-cols-2';
  }
  if (count === 3) {
    return 'grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3';
  }
  return 'grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4';
}
