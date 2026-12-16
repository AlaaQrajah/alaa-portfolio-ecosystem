import {
  resolveVisualTheme,
  VISUAL_THEME_IDS,
  VISUAL_THEMES,
} from '../../config/themes.js';

export const DEFAULT_THEME_ID = 'default';
export const ALL_THEME_IDS = [DEFAULT_THEME_ID, ...VISUAL_THEME_IDS];

export { resolveVisualTheme, VISUAL_THEME_IDS, VISUAL_THEMES };

export const CLASSIC_THEMES = {
  dark: {
    id: 'default',
    dataTheme: 'default-dark',
    number: '00',
    name: { en: 'Cyber Midnight', ar: 'الافتراضي (سماوي)' },
    mood: {
      en: 'Classic Cyber Cyan & Electric Aurora',
      ar: 'الهوية الافتراضية — أزرق سماوي وأورورا',
    },
    shades: ['#070B14', '#0F172A', '#1E293B', '#06B6D4', '#6366F1', '#F8FAFC'],
    btnText: '#FFFFFF',
    btnBg: 'linear-gradient(135deg, #06b6d4, #2563eb, #4f46e5)',
    headingGradient: 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #818cf8 100%)',
    fonts: {
      enHeading: "'Plus Jakarta Sans', 'Cairo', system-ui, sans-serif",
      enBody: "'Plus Jakarta Sans', 'Cairo', system-ui, sans-serif",
      arHeading: "'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif",
      arBody: "'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif",
      labelEn: 'Plus Jakarta Sans',
      labelAr: 'Cairo',
    },
    geometry: {
      cardRadius: '16px',
      buttonRadius: '12px',
      cardBlur: '20px',
      cardBorder: 'rgba(148, 163, 184, 0.15)',
    },
    atmosphere: {
      ambientGlow: 'rgba(6, 182, 212, 0.2)',
      pattern: 'grid',
      patternOpacity: '0.075',
    },
    crispColor: 'blue_grey',
  },
  light: {
    id: 'default',
    dataTheme: 'default-light',
    number: '00',
    name: { en: 'Clean Alabaster', ar: 'الافتراضي (نهاري)' },
    mood: {
      en: 'Classic Alabaster & Sapphire Clarity',
      ar: 'الهوية الافتراضية النهارية — صفاء وأزرق ياقوتي',
    },
    shades: ['#F8FAFC', '#FFFFFF', '#E2E8F0', '#06B6D4', '#4F46E5', '#0F172A'],
    btnText: '#FFFFFF',
    btnBg: 'linear-gradient(135deg, #06b6d4, #2563eb, #4f46e5)',
    headingGradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #4f46e5 100%)',
    fonts: {
      enHeading: "'Plus Jakarta Sans', 'Cairo', system-ui, sans-serif",
      enBody: "'Plus Jakarta Sans', 'Cairo', system-ui, sans-serif",
      arHeading: "'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif",
      arBody: "'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif",
      labelEn: 'Plus Jakarta Sans',
      labelAr: 'Cairo',
    },
    geometry: {
      cardRadius: '16px',
      buttonRadius: '12px',
      cardBlur: '20px',
      cardBorder: 'rgba(226, 232, 240, 0.95)',
    },
    atmosphere: {
      ambientGlow: 'rgba(56, 189, 248, 0.18)',
      pattern: 'dots',
      patternOpacity: '0.14',
    },
    crispColor: 'blue',
  },
};

export function normalizeThemeId(candidate) {
  if (candidate === DEFAULT_THEME_ID || candidate === 'dark' || candidate === 'light') {
    return DEFAULT_THEME_ID;
  }
  if (VISUAL_THEME_IDS.includes(candidate)) {
    return candidate;
  }
  return DEFAULT_THEME_ID;
}

export function normalizeColorMode(candidate) {
  return candidate === 'light' ? 'light' : 'dark';
}

export function resolveActiveThemeSpec(themeId = DEFAULT_THEME_ID, mode = 'dark') {
  const normalizedId = normalizeThemeId(themeId);
  if (normalizedId === DEFAULT_THEME_ID) {
    return mode === 'light' ? CLASSIC_THEMES.light : CLASSIC_THEMES.dark;
  }
  return resolveVisualTheme(normalizedId);
}

/**
 * Generates full CSS custom properties for BOTH Dark Mode and Light Mode
 * across Classic Default and all 10 Visual Art Direction themes.
 */
export function buildThemeCssVariables(themeIdOrObj = DEFAULT_THEME_ID, lang = 'en', mode = 'dark') {
  const resolved =
    typeof themeIdOrObj === 'object' && themeIdOrObj !== null
      ? themeIdOrObj
      : resolveActiveThemeSpec(themeIdOrObj, mode);

  const isClassic = resolved.id === DEFAULT_THEME_ID;
  const isLightMode = mode === 'light';
  const isRtl = lang === 'ar';

  if (isClassic) {
    const classic = isLightMode ? CLASSIC_THEMES.light : CLASSIC_THEMES.dark;
    return {
      '--color-scheme': isLightMode ? 'light' : 'dark',
      '--bg-primary': classic.shades[0],
      '--bg-surface': classic.shades[1],
      '--border-color': classic.shades[2],
      '--accent-primary': classic.shades[3],
      '--accent-secondary': isLightMode ? '#0284c7' : '#22d3ee',
      '--text-primary': classic.shades[5],
      '--text-secondary': isLightMode ? '#475569' : '#cbd5e1',
      '--btn-text': classic.btnText,
      '--btn-bg': classic.btnBg,
      '--heading-gradient': classic.headingGradient,
      '--surface-card': isLightMode ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.65)',
      '--surface-soft': isLightMode ? 'rgba(248, 250, 252, 0.9)' : 'rgba(2, 6, 23, 0.5)',
      '--card-border': classic.geometry.cardBorder,
      '--card-shadow': isLightMode
        ? '0 18px 38px -24px rgba(15, 23, 42, 0.16)'
        : '0 20px 44px -26px rgba(0, 0, 0, 0.65)',
      '--radius-card': classic.geometry.cardRadius,
      '--radius-button': classic.geometry.buttonRadius,
      '--card-blur': classic.geometry.cardBlur,
      '--ambient-glow-color': classic.atmosphere.ambientGlow,
      '--bg-pattern-opacity': classic.atmosphere.patternOpacity,
      '--vignette-opacity': isLightMode ? '0' : '0.45',
      '--font-heading': isRtl ? classic.fonts.arHeading : classic.fonts.enHeading,
      '--font-body': isRtl ? classic.fonts.arBody : classic.fonts.enBody,
    };
  }

  const s = resolved.shades;

  if (isLightMode) {
    // Palette-matched Light Mode: airy tinted pastel background, crisp white cards,
    // deep ink text from shades[0]/[1], and saturated accents from shades[2]/[3].
    return {
      '--color-scheme': 'light',
      '--bg-primary': `color-mix(in srgb, ${s[5]} 42%, #ffffff)`,
      '--bg-surface': '#ffffff',
      '--border-color': `color-mix(in srgb, ${s[3]} 34%, #e2e8f0)`,
      '--accent-primary': s[3],
      '--accent-secondary': s[2],
      '--text-primary': s[0],
      '--text-secondary': s[1],
      '--btn-text': resolved.btnText,
      '--btn-bg': `linear-gradient(135deg, ${s[3]}, ${s[4]})`,
      '--heading-gradient': `linear-gradient(135deg, ${s[0]} 0%, ${s[2]} 52%, ${s[3]} 100%)`,
      '--surface-card': `color-mix(in srgb, #ffffff 88%, ${s[5]})`,
      '--surface-soft': `color-mix(in srgb, ${s[5]} 55%, #ffffff)`,
      '--card-border': `color-mix(in srgb, ${s[3]} 32%, rgba(226, 232, 240, 0.9))`,
      '--card-shadow': `0 18px 38px -22px color-mix(in srgb, ${s[2]} 26%, rgba(15, 23, 42, 0.12))`,
      '--radius-card': resolved.geometry.cardRadius,
      '--radius-button': resolved.geometry.buttonRadius,
      '--card-blur': resolved.geometry.cardBlur,
      '--ambient-glow-color': `color-mix(in srgb, ${s[3]} 20%, transparent)`,
      '--bg-pattern-opacity':
        resolved.atmosphere.pattern === 'dots'
          ? '0.16'
          : resolved.atmosphere.pattern === 'grid'
            ? '0.06'
            : '0',
      '--vignette-opacity': '0',
      '--font-heading': isRtl ? resolved.fonts.arHeading : resolved.fonts.enHeading,
      '--font-body': isRtl ? resolved.fonts.arBody : resolved.fonts.enBody,
    };
  }

  // Dark Mode of the chosen Art Direction theme
  return {
    '--color-scheme': 'dark',
    '--bg-primary': s[0],
    '--bg-surface': s[1],
    '--border-color': s[2],
    '--accent-primary': s[3],
    '--accent-secondary': s[4],
    '--text-primary': s[5],
    '--text-secondary': s[4],
    '--btn-text': resolved.btnText,
    '--btn-bg': `linear-gradient(135deg, ${s[3]}, ${s[4]})`,
    '--heading-gradient': `linear-gradient(135deg, ${s[5]} 0%, ${s[4]} 48%, ${s[3]} 100%)`,
    '--surface-card': `color-mix(in srgb, ${s[1]} 38%, color-mix(in srgb, ${s[0]} 86%, transparent))`,
    '--surface-soft': `color-mix(in srgb, ${s[1]} 28%, color-mix(in srgb, ${s[0]} 82%, transparent))`,
    '--card-border': resolved.geometry.cardBorder,
    '--card-shadow': '0 20px 44px -26px rgba(0, 0, 0, 0.65)',
    '--radius-card': resolved.geometry.cardRadius,
    '--radius-button': resolved.geometry.buttonRadius,
    '--card-blur': resolved.geometry.cardBlur,
    '--ambient-glow-color': resolved.atmosphere.ambientGlow,
    '--bg-pattern-opacity': resolved.atmosphere.patternOpacity,
    '--vignette-opacity': '0.45',
    '--font-heading': isRtl ? resolved.fonts.arHeading : resolved.fonts.enHeading,
    '--font-body': isRtl ? resolved.fonts.arBody : resolved.fonts.enBody,
  };
}
