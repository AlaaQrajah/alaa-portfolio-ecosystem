import { useEffect } from 'react';
import {
  buildThemeCssVariables,
  resolveActiveThemeSpec,
  useAppStore,
} from '../../../core/index.js';

/**
 * Synchronizes the active color theme + Dark/Light polarity (`data-theme`,
 * `data-mode`, `.dark` class, CSS variables, theme-color meta, and RTL/LTR) onto `<html>`.
 */
export function ThemeProvider({ children }) {
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const lang = useAppStore((s) => s.lang);

  useEffect(() => {
    const root = document.documentElement;
    const activeTheme = resolveActiveThemeSpec(themeId, mode);
    const cssVars = buildThemeCssVariables(activeTheme, lang, mode);

    if (mode === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }

    root.setAttribute('data-theme', activeTheme.dataTheme || activeTheme.id);
    root.setAttribute('data-mode', mode);

    for (const [prop, value] of Object.entries(cssVars)) {
      root.style.setProperty(prop, value);
    }

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        mode === 'light' ? '#FFFFFF' : activeTheme.shades[0]
      );
    }
  }, [themeId, mode, lang]);

  useEffect(() => {
    const root = document.documentElement;
    const isRtl = lang === 'ar';
    root.setAttribute('lang', lang);
    root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.title = isRtl
      ? 'علاء قراجة | مطور واجهات أمامية وطالب هندسة معلوماتية'
      : 'Alaa Qrajah | Front-End Developer & Informatics Engineer';
  }, [lang]);

  return children;
}

export default ThemeProvider;
