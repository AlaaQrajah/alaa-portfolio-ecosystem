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
