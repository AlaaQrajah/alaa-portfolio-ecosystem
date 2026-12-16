/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-body-ar)', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        themePrimary: 'var(--bg-primary)',
        themeSurface: 'var(--bg-surface)',
        themeBorder: 'var(--border-color)',
        themeAccent: 'var(--accent-primary)',
        themeAccentSoft: 'var(--accent-secondary)',
        themeText: 'var(--text-primary)',
        themeMuted: 'var(--text-secondary)',
        themeBtnText: 'var(--btn-text)',
      },
      borderRadius: {
        themeCard: 'var(--radius-card)',
        themeBtn: 'var(--radius-button)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.95' },
        },
      },
    },
  },
  plugins: [],
};
