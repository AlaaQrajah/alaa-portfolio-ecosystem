import { DEFAULT_THEME_ID, resolveActiveThemeSpec, useAppStore } from '../../../core/index.js';
import CyberMeshSvg from '../../assets/CyberMeshSvg';

/**
 * Fixed ambient stage lighting layer adapting dynamically to both the active color
 * theme and Dark/Light polarity.
 */
export function AmbientBackdrop() {
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const activeTheme = resolveActiveThemeSpec(themeId, mode);
  const { pattern } = activeTheme.atmosphere;
  const isClassicDark = themeId === DEFAULT_THEME_ID && mode === 'dark';

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden theme-transition"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      aria-hidden="true"
    >
      {/* Dynamic Pattern Overlay (grid | dots | clean) */}
      {pattern === 'grid' && (
        <div
          className="absolute inset-0 theme-pattern-grid theme-transition"
          style={{ opacity: 'var(--bg-pattern-opacity)' }}
        />
      )}
      {pattern === 'dots' && (
        <div
          className="absolute inset-0 theme-pattern-dots theme-transition"
          style={{ opacity: 'var(--bg-pattern-opacity)' }}
        />
      )}
      {isClassicDark && <CyberMeshSvg />}

      {/* Subtle Vignette Depth (active in Dark Mode) */}
      <div
        className="absolute inset-0 theme-transition"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, transparent 0%, color-mix(in srgb, var(--bg-primary) 55%, #000000) 100%)',
          opacity: 'var(--vignette-opacity, 0.45)',
        }}
      />

      {/* Ambient Stage Side-Lights */}
      <div
        className="absolute top-[16%] -start-36 h-[420px] w-[420px] rounded-full blur-[125px] animate-float-slow theme-transition"
        style={{ backgroundColor: 'var(--ambient-glow-color)' }}
      />
      <div
        className="absolute top-[22%] -end-36 h-[420px] w-[420px] rounded-full blur-[125px] animate-float-slow theme-transition"
        style={{
          backgroundColor: 'var(--ambient-glow-color)',
          animationDelay: '-3.5s',
        }}
      />
      <div
        className="absolute bottom-[8%] -start-28 h-[340px] w-[340px] rounded-full blur-[120px] animate-pulse-glow theme-transition"
        style={{
          background: 'color-mix(in srgb, var(--accent-secondary) 16%, transparent)',
        }}
      />
      <div
        className="absolute -bottom-32 end-1/4 h-[360px] w-[460px] rounded-full blur-[140px] animate-pulse-glow theme-transition"
        style={{
          backgroundColor: 'var(--ambient-glow-color)',
          animationDelay: '-2s',
        }}
      />
    </div>
  );
}

export default AmbientBackdrop;
