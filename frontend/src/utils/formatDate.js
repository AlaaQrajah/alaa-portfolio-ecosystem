import { format, formatDistanceToNow } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

export function formatReadableDate(dateInput, lang = 'en') {
  if (!dateInput) return '';
  try {
    const date = new Date(dateInput);
    const locale = lang === 'ar' ? ar : enUS;
    return format(date, 'MMM d, yyyy', { locale });
  } catch {
    return '';
  }
}

export function formatRelativeTime(dateInput, lang = 'en') {
  if (!dateInput) return '';
  try {
    const date = new Date(dateInput);
    const locale = lang === 'ar' ? ar : enUS;
    return formatDistanceToNow(date, { addSuffix: true, locale });
  } catch {
    return '';
  }
}
