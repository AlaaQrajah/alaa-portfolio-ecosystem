/**
 * Complete 10-Theme Visual Art Direction Specification.
 * Each theme defines 6 shades (dark -> light), EN/AR typography,
 * geometry radii, ambient stage lighting, and background texture.
 */
export const VISUAL_THEMES = [
  {
    id: 'midnight-emerald',
    number: '01',
    name: { en: 'Midnight Emerald', ar: 'الزمرد الليلي' },
    mood: {
      en: 'Precision Tech & Architectural Depth',
      ar: 'دقة تقنية وعمق معماري',
    },
    shades: ['#071D16', '#0E3B2E', '#174D38', '#2E7D5B', '#5EBE97', '#D6F7E8'],
    btnText: '#FFFFFF',
    fonts: {
      enHeading: "'Space Grotesk', system-ui, sans-serif",
      enBody: "'Inter', system-ui, sans-serif",
      arHeading: "'Cairo', system-ui, sans-serif",
      arBody: "'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif",
      labelEn: 'Space Grotesk + Inter',
      labelAr: 'Cairo + IBM Plex Sans',
    },
    geometry: {
      cardRadius: '12px',
      buttonRadius: '10px',
      cardBlur: '16px',
      cardBorder: 'rgba(23, 77, 56, 0.72)',
    },
    atmosphere: {
      ambientGlow: 'rgba(46, 125, 91, 0.22)',
      pattern: 'grid',
      patternOpacity: '0.03',
    },
  },
  {
    id: 'sunset-coral',
    number: '02',
    name: { en: 'Sunset Coral', ar: 'مرجان الغروب' },
    mood: {
      en: 'Warm Creative Studio & Editorial Boldness',
      ar: 'استوديو إبداعي دافئ وجرأة تحريرية',
    },
    shades: ['#351016', '#A52E36', '#E25454', '#FF806A', '#FFB29D', '#FFE5DE'],
    btnText: '#351016',
    fonts: {
      enHeading: "'Plus Jakarta Sans', system-ui, sans-serif",
      enBody: "'DM Sans', system-ui, sans-serif",
      arHeading: "'Tajawal', system-ui, sans-serif",
      arBody: "'Readex Pro', 'Tajawal', system-ui, sans-serif",
      labelEn: 'Plus Jakarta + DM Sans',
      labelAr: 'Tajawal + Readex Pro',
    },
    geometry: {
      cardRadius: '20px',
      buttonRadius: '14px',
      cardBlur: '18px',
      cardBorder: 'rgba(226, 84, 84, 0.38)',
    },
    atmosphere: {
      ambientGlow: 'rgba(255, 128, 106, 0.24)',
      pattern: 'clean',
      patternOpacity: '0',
    },
  },
  {
    id: 'arctic-ice',
    number: '03',
    name: { en: 'Arctic Ice', ar: 'الجليد القطبي' },
    mood: {
      en: 'Clean Minimalist & Futuristic Clarity',
      ar: 'بساطة عصرية ووضوح مستقبلي',
    },
    shades: ['#0B2A3D', '#104E6F', '#1E7EA0', '#4DB6D6', '#A9E4F7', '#E6F8FF'],
    btnText: '#0B2A3D',
    fonts: {
      enHeading: "'Outfit', system-ui, sans-serif",
      enBody: "'Inter', system-ui, sans-serif",
      arHeading: "'Almarai', system-ui, sans-serif",
      arBody: "'IBM Plex Sans Arabic', 'Almarai', system-ui, sans-serif",
      labelEn: 'Outfit + Inter',
      labelAr: 'Almarai + IBM Plex Sans',
    },
    geometry: {
      cardRadius: '16px',
      buttonRadius: '12px',
      cardBlur: '20px',
      cardBorder: 'rgba(77, 182, 214, 0.35)',
    },
    atmosphere: {
      ambientGlow: 'rgba(77, 182, 214, 0.22)',
      pattern: 'clean',
      patternOpacity: '0.02',
    },
  },
  {
    id: 'royal-sapphire',
    number: '04',
    name: { en: 'Royal Sapphire', ar: 'الياقوت الملكي' },
    mood: {
      en: 'Executive Luxury & High-Trust Engineering',
      ar: 'فخامة تنفيذية وهندسة موثوقة',
    },
    shades: ['#091747', '#0D2C8E', '#1746A2', '#3B82F6', '#7DB2FF', '#E6F0FF'],
    btnText: '#FFFFFF',
    fonts: {
      enHeading: "'Sora', system-ui, sans-serif",
      enBody: "'Inter', system-ui, sans-serif",
      arHeading: "'Cairo', system-ui, sans-serif",
      arBody: "'Noto Sans Arabic', 'Cairo', system-ui, sans-serif",
      labelEn: 'Sora + Inter',
      labelAr: 'Cairo + Noto Sans Arabic',
    },
    geometry: {
      cardRadius: '14px',
      buttonRadius: '11px',
      cardBlur: '18px',
      cardBorder: 'rgba(59, 130, 246, 0.35)',
    },
    atmosphere: {
      ambientGlow: 'rgba(59, 130, 246, 0.25)',
      pattern: 'grid',
      patternOpacity: '0.03',
    },
  },
  {
    id: 'champagne-gold',
    number: '05',
    name: { en: 'Champagne Gold', ar: 'ذهب الشمبانيا' },
    mood: {
      en: 'Haute Couture & Editorial Prestige',
      ar: 'فخامة كلاسيكية وهيبة تحريرية',
    },
    shades: ['#2E1A05', '#5C3311', '#A66B2E', '#D1A450', '#F2D7A4', '#FFF5E1'],
    btnText: '#2E1A05',
    fonts: {
      enHeading: "'Playfair Display', Georgia, serif",
      enBody: "'Plus Jakarta Sans', system-ui, sans-serif",
      arHeading: "'Amiri', Georgia, serif",
      arBody: "'Readex Pro', 'Cairo', system-ui, sans-serif",
      labelEn: 'Playfair Display + Jakarta',
      labelAr: 'Amiri + Readex Pro',
    },
    geometry: {
      cardRadius: '8px',
      buttonRadius: '6px',
      cardBlur: '14px',
      cardBorder: 'rgba(209, 164, 80, 0.35)',
    },
    atmosphere: {
      ambientGlow: 'rgba(209, 164, 80, 0.22)',
      pattern: 'clean',
      patternOpacity: '0',
    },
  },
  {
    id: 'dusty-rose',
    number: '06',
    name: { en: 'Dusty Rose', ar: 'الورد المخملي' },
    mood: {
      en: 'Modern Aesthetic & Soft Contemporary',
      ar: 'جمالية معاصرة ونعومة مخملية',
    },
    shades: ['#381A27', '#6E2D40', '#98546D', '#C27C92', '#E7A9BA', '#F7E4E9'],
    btnText: '#381A27',
    fonts: {
      enHeading: "'Syne', system-ui, sans-serif",
      enBody: "'DM Sans', system-ui, sans-serif",
      arHeading: "'Tajawal', system-ui, sans-serif",
      arBody: "'IBM Plex Sans Arabic', 'Tajawal', system-ui, sans-serif",
      labelEn: 'Syne + DM Sans',
      labelAr: 'Tajawal + IBM Plex Sans',
    },
    geometry: {
      cardRadius: '24px',
      buttonRadius: '9999px',
      cardBlur: '20px',
      cardBorder: 'rgba(194, 124, 146, 0.34)',
    },
    atmosphere: {
      ambientGlow: 'rgba(194, 124, 146, 0.24)',
      pattern: 'clean',
      patternOpacity: '0',
    },
  },
  {
    id: 'cyber-lime',
    number: '07',
    name: { en: 'Cyber Lime', ar: 'اللايم السيبراني' },
    mood: {
      en: 'High-Voltage Developer & Cyberpunk Terminal',
      ar: 'طاقة مطورين عالية وطابع سيبراني',
    },
    shades: ['#0B1405', '#1F3D0D', '#4A7C0E', '#8FD728', '#C7F45B', '#EAFED6'],
    btnText: '#0B1405',
    fonts: {
      enHeading: "'JetBrains Mono', monospace",
      enBody: "'Space Grotesk', system-ui, sans-serif",
      arHeading: "'Chakra Petch', 'Cairo', system-ui, sans-serif",
      arBody: "'Cairo', system-ui, sans-serif",
      labelEn: 'JetBrains Mono + Space Grotesk',
      labelAr: 'Chakra Petch + Cairo',
    },
    geometry: {
      cardRadius: '4px',
      buttonRadius: '4px',
      cardBlur: '12px',
      cardBorder: 'rgba(143, 215, 40, 0.38)',
    },
    atmosphere: {
      ambientGlow: 'rgba(143, 215, 40, 0.26)',
      pattern: 'dots',
      patternOpacity: '0.16',
    },
  },
  {
    id: 'teal-ocean',
    number: '08',
    name: { en: 'Teal Ocean', ar: 'المحيط الفيروزي' },
    mood: {
      en: 'Deep Bioluminescent & Fluid Motion',
      ar: 'توهج بحري عميق وحركة انسيابية',
    },
    shades: ['#062C30', '#0B6B6E', '#0FA3A8', '#2ED4C7', '#82ECE4', '#D9FAF6'],
    btnText: '#062C30',
    fonts: {
      enHeading: "'Montserrat', system-ui, sans-serif",
      enBody: "'Inter', system-ui, sans-serif",
      arHeading: "'Almarai', system-ui, sans-serif",
      arBody: "'Readex Pro', 'Almarai', system-ui, sans-serif",
      labelEn: 'Montserrat + Inter',
      labelAr: 'Almarai + Readex Pro',
    },
    geometry: {
      cardRadius: '18px',
      buttonRadius: '13px',
      cardBlur: '18px',
      cardBorder: 'rgba(46, 212, 199, 0.34)',
    },
    atmosphere: {
      ambientGlow: 'rgba(46, 212, 199, 0.22)',
      pattern: 'clean',
      patternOpacity: '0.02',
    },
  },
  {
    id: 'amethyst',
    number: '09',
    name: { en: 'Amethyst', ar: 'الجمشت البنفسجي' },
    mood: {
      en: 'Visionary Creative & Mystical Depth',
      ar: 'رؤية إبداعية وعمق بنفسجي ساحر',
    },
    shades: ['#24103D', '#4B1E7A', '#7038A5', '#A56DE2', '#D6B6F5', '#F3E8FF'],
    btnText: '#FFFFFF',
    fonts: {
      enHeading: "'Outfit', system-ui, sans-serif",
      enBody: "'Plus Jakarta Sans', system-ui, sans-serif",
      arHeading: "'Cairo', system-ui, sans-serif",
      arBody: "'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif",
      labelEn: 'Outfit + Plus Jakarta',
      labelAr: 'Cairo + IBM Plex Sans',
    },
    geometry: {
      cardRadius: '16px',
      buttonRadius: '12px',
      cardBlur: '18px',
      cardBorder: 'rgba(165, 109, 226, 0.38)',
    },
    atmosphere: {
      ambientGlow: 'rgba(165, 109, 226, 0.26)',
      pattern: 'dots',
      patternOpacity: '0.08',
    },
  },
  {
    id: 'burnt-copper',
    number: '10',
    name: { en: 'Burnt Copper', ar: 'النحاس المصهور' },
    mood: {
      en: 'Industrial Craft & Warm Terracotta',
      ar: 'حرفية صناعية ودفء الطين المحروق',
    },
    shades: ['#3B1F0E', '#6A2E14', '#A14E22', '#D2693C', '#E8A067', '#FCE9D8'],
    btnText: '#FFFFFF',
    fonts: {
      enHeading: "'Bricolage Grotesque', system-ui, sans-serif",
      enBody: "'Inter', system-ui, sans-serif",
      arHeading: "'Tajawal', system-ui, sans-serif",
      arBody: "'IBM Plex Sans Arabic', 'Tajawal', system-ui, sans-serif",
      labelEn: 'Bricolage + Inter',
      labelAr: 'Tajawal + IBM Plex Sans',
    },
    geometry: {
      cardRadius: '10px',
      buttonRadius: '8px',
      cardBlur: '16px',
      cardBorder: 'rgba(210, 105, 60, 0.36)',
    },
    atmosphere: {
      ambientGlow: 'rgba(210, 105, 60, 0.24)',
      pattern: 'grid',
      patternOpacity: '0.025',
    },
  },
];

export const DEFAULT_THEME_ID = 'default';
export const VISUAL_THEME_IDS = VISUAL_THEMES.map((t) => t.id);

export function resolveVisualTheme(themeId) {
  return VISUAL_THEMES.find((t) => t.id === themeId) || VISUAL_THEMES[0];
}
