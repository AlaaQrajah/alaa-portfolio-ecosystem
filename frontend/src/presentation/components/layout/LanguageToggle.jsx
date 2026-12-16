import { Languages } from 'lucide-react';

export function LanguageToggle({ lang = 'en', onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle language"
      style={{
        borderRadius: 'var(--radius-button)',
        borderColor: 'var(--card-border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
        color: 'var(--text-primary)',
      }}
      className="inline-flex h-10 items-center gap-1.5 border px-3 text-xs font-bold theme-transition hover:brightness-110 cursor-pointer"
    >
      <Languages className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
      <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
    </button>
  );
}

export default LanguageToggle;
