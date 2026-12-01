import { useAppStore } from '../stores/useAppStore';
import { translations } from '../i18n/translations';

export function useDirection() {
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  const toggleLang = useAppStore((s) => s.toggleLang);
  const isRtl = lang === 'ar';
  const dir = isRtl ? 'rtl' : 'ltr';
  const t = translations[lang] || translations.en;

  return { lang, dir, isRtl, t, setLang, toggleLang };
}

export default useDirection;
