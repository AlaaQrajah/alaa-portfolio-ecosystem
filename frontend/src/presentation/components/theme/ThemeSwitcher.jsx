import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Moon, Palette, RotateCcw, Sun, Type, X } from 'lucide-react';
import {
  CLASSIC_THEMES,
  DEFAULT_THEME_ID,
  resolveActiveThemeSpec,
  useAppStore,
  VISUAL_THEMES,
} from '../../../core/index.js';
import { useDirection } from '../../presenters/useDirection.js';
import { cn } from '../../lib/utils.js';

/**
 * Miniature 6-shade capsule strip displayed inside the active theme summary.
 */
export function StackedCapsuleSwatch({ shades = [], compact = false }) {
  if (compact) {
    return (
      <div className="inline-flex items-center -space-x-1 rtl:space-x-reverse" aria-hidden="true">
        {shades.map((hex) => (
          <span
            key={hex}
            className="h-3 w-3 rounded-full border border-white/30 shadow-sm"
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
      {shades.map((hex) => (
        <div
          key={hex}
          className="h-5 rounded-full border border-black/10 dark:border-white/15 shadow-sm"
          style={{ backgroundColor: hex }}
          title={hex}
        />
      ))}
    </div>
  );
}

/**
 * Clean circular Navbar trigger opening the Display Settings / Theme Studio drawer.
 */
export function NavbarThemeTrigger() {
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const openThemeStudio = useAppStore((s) => s.openThemeStudio);
  const { t } = useDirection();
  const activeTheme = resolveActiveThemeSpec(themeId, mode);

  return (
    <button
      type="button"
      onClick={openThemeStudio}
      aria-label={t.themeStudio?.openLabel || 'Open Display Settings'}
      title={t.themeStudio?.openLabel || 'Display Settings'}
      className="inline-flex h-10 items-center gap-2 border px-2.5 text-xs font-bold theme-transition cursor-pointer hover:brightness-110"
      style={{
        borderRadius: 'var(--radius-button)',
        borderColor: 'var(--card-border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
        color: 'var(--text-primary)',
      }}
    >
      <Palette className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
      <span
        className="h-3.5 w-3.5 rounded-full border border-white/30 shadow-sm"
        style={{
          background: `linear-gradient(135deg, ${activeTheme.shades[3]}, ${activeTheme.shades[4]})`,
        }}
        aria-hidden="true"
      />
    </button>
  );
}

/**
 * Clean Display Settings Slide-Over Drawer:
 * - Section 1: Display Mode cards (Light / Dark) preserving active theme colors
 * - Section 2: Circular Color Swatches (Classic Default + 10 Visual Themes)
 * - Section 3: Active Visual Identity preview (typography, radius, 6-shade palette)
 * - Footer: Reset to Default button
 */
export function ThemeSwitcher() {
  const isOpen = useAppStore((s) => s.isThemeStudioOpen);
  const closeThemeStudio = useAppStore((s) => s.closeThemeStudio);
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const setTheme = useAppStore((s) => s.setTheme);
  const setMode = useAppStore((s) => s.setMode);
  const resetAppearance = useAppStore((s) => s.resetAppearance);
  const { lang, isRtl, t } = useDirection();

  const studioLabels = t.themeStudio || {};
  const activeTheme = resolveActiveThemeSpec(themeId, mode);
  const classicSpec = mode === 'light' ? CLASSIC_THEMES.light : CLASSIC_THEMES.dark;

  useEffect(() => {
    document.body.classList.toggle('theme-studio-open', isOpen);
    if (typeof window !== 'undefined' && Array.isArray(window.$crisp)) {
      window.$crisp.push(['do', isOpen ? 'chat:hide' : 'chat:show']);
    }
    if (!isOpen) return () => document.body.classList.remove('theme-studio-open');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeThemeStudio();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('theme-studio-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeThemeStudio]);

  const themeCircles = [
    {
      id: DEFAULT_THEME_ID,
      number: '00',
      title: studioLabels.defaultBtn || classicSpec.name[lang] || classicSpec.name.en,
      colorA: '#06B6D4',
      colorB: '#6366F1',
      checkColor: '#FFFFFF',
    },
    ...VISUAL_THEMES.map((item) => ({
      id: item.id,
      number: item.number,
      title: item.name[lang] || item.name.en,
      colorA: item.shades[3],
      colorB: item.shades[4],
      checkColor: item.btnText,
    })),
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[2147483000] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={studioLabels.title || 'Display Settings'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeThemeStudio}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-sm flex-col border-s shadow-2xl theme-transition"
            style={{
              backgroundColor: mode === 'light' ? '#FFFFFF' : 'var(--bg-primary)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-primary)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-3 border-b px-5 py-4"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center"
                  style={{
                    borderRadius: 'var(--radius-button)',
                    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 16%, transparent)',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <Palette className="h-4 w-4" />
                </span>
                <h2
                  className="font-heading text-base font-extrabold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {studioLabels.title || 'Display Settings'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeThemeStudio}
                aria-label="Close Display Settings"
                className="flex h-8 w-8 items-center justify-center border cursor-pointer hover:brightness-110 theme-transition"
                style={{
                  borderRadius: 'var(--radius-button)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Section 1: Display Mode (Light / Dark) */}
              <div className="space-y-3">
                <p
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {studioLabels.modeLabel || 'Display Mode'}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'light', label: studioLabels.classicLight || 'Light', Icon: Sun },
                    { key: 'dark', label: studioLabels.classicDark || 'Dark', Icon: Moon },
                  ].map(({ key, label, Icon }) => {
                    const isSelected = mode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMode(key)}
                        style={{
                          borderRadius: 'var(--radius-card)',
                          borderColor: isSelected
                            ? 'var(--accent-primary)'
                            : 'var(--card-border)',
                          backgroundColor: isSelected
                            ? 'color-mix(in srgb, var(--accent-primary) 14%, transparent)'
                            : 'var(--surface-soft)',
                          color: isSelected ? 'var(--accent-secondary)' : 'var(--text-primary)',
                        }}
                        className="flex flex-col items-center justify-center gap-2 border py-4 text-xs font-bold theme-transition cursor-pointer hover:brightness-105"
                      >
                        <Icon className="h-5 w-5" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Circular Color Swatches */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {studioLabels.colorLabel || 'Primary Color'}
                  </p>
                  <span
                    className="font-mono text-[11px] font-bold"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {activeTheme.number}. {activeTheme.name[lang] || activeTheme.name.en}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {themeCircles.map((circle) => {
                    const isActive = themeId === circle.id;
                    return (
                      <button
                        key={circle.id}
                        type="button"
                        onClick={() => setTheme(circle.id)}
                        title={`${circle.number}. ${circle.title}`}
                        aria-label={`${circle.number}. ${circle.title}`}
                        aria-pressed={isActive}
                        className={cn(
                          'relative flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 cursor-pointer',
                          isActive ? 'scale-110 ring-2 ring-offset-2' : 'hover:scale-105'
                        )}
                        style={{
                          background: `linear-gradient(135deg, ${circle.colorA}, ${circle.colorB})`,
                          '--tw-ring-color': circle.colorA,
                          '--tw-ring-offset-color':
                            mode === 'light' ? '#FFFFFF' : activeTheme.shades[0],
                        }}
                      >
                        {isActive && (
                          <Check className="h-4 w-4 drop-shadow" style={{ color: circle.checkColor }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Active Visual Identity Preview */}
              <div
                className="border p-4 space-y-3"
                style={{
                  borderRadius: 'var(--radius-card)',
                  borderColor: 'var(--card-border)',
                  backgroundColor: 'var(--surface-soft)',
                }}
              >
                <div className="space-y-1">
                  <p
                    className="font-heading text-sm font-extrabold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeTheme.number}. {activeTheme.name[lang] || activeTheme.name.en}
                  </p>
                  <p className="text-xs opacity-90" style={{ color: 'var(--text-secondary)' }}>
                    {activeTheme.mood[lang] || activeTheme.mood.en}
                  </p>
                </div>

                <StackedCapsuleSwatch shades={activeTheme.shades} />

                <div
                  className="flex items-center justify-between gap-2 pt-1 text-[11px] font-mono"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Type className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                    {isRtl ? activeTheme.fonts.labelAr : activeTheme.fonts.labelEn}
                  </span>
                  <span
                    className="shrink-0 rounded px-2 py-0.5 border"
                    style={{ borderColor: 'var(--card-border)' }}
                  >
                    {activeTheme.geometry.cardRadius}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Reset Action */}
            <div
              className="border-t p-5"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <button
                type="button"
                onClick={resetAppearance}
                style={{
                  borderRadius: 'var(--radius-button)',
                  background: 'var(--btn-bg)',
                  color: 'var(--btn-text)',
                }}
                className="flex w-full items-center justify-center gap-2 py-3 text-xs font-bold shadow-md hover:brightness-110 theme-transition cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{studioLabels.resetBtn || 'Reset to Default'}</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ThemeSwitcher;
