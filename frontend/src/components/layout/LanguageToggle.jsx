import { Languages } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';

export function LanguageToggle() {
  const { lang, toggleLang } = useDirection();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label="Toggle language"
      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/70 px-3 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all cursor-pointer"
    >
      <Languages className="h-3.5 w-3.5 text-cyan-500" />
      <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
    </button>
  );
}

export default LanguageToggle;
