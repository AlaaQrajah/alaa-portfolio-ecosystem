import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { DEFAULT_THEME_ID, resolveActiveThemeSpec, useAppStore } from '../../../core/index.js';
import CyberMeshSvg from '../../assets/CyberMeshSvg';

/**
 * Fixed ambient stage lighting layer combining:
 * - Aurora flowing gradient wave (`animate-aurora`)
 * - Interactive multi-orb animated background (`animate-first..fifth` + subtle pointer follow)
 * - Classic CyberMeshSvg / Grid / Dots pattern overlay
 * - Radial edge spotlights adapted dynamically to active theme + Light/Dark mode
 */
export function AmbientBackdrop() {
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const activeTheme = resolveActiveThemeSpec(themeId, mode);
  const { pattern } = activeTheme.atmosphere;
  const isClassicDark = themeId === DEFAULT_THEME_ID && mode === 'dark';

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 24 });

  useEffect(() => {
    const onPointerMove = (e) => {
      const offsetX = (e.clientX / window.innerWidth - 0.5) * 90;
      const offsetY = (e.clientY / window.innerHeight - 0.5) * 70;
      pointerX.set(offsetX);
      pointerY.set(offsetY);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerX, pointerY]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden theme-transition"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      aria-hidden="true"
    >
      {/* Aurora Flowing Band Layer */}
      <div
        className="animate-aurora absolute -inset-[10px] opacity-30 blur-[12px] theme-transition [mask-image:radial-gradient(ellipse_at_80%_0%,black_15%,transparent_72%)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(100deg, transparent 0%, transparent 10%, var(--accent-primary) 16%, var(--accent-secondary) 22%, transparent 30%)',
          backgroundSize: '260% 160%',
        }}
      />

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

      {/* Subtle Vignette Depth (Dark Mode) */}
      <div
        className="absolute inset-0 theme-transition"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, transparent 0%, color-mix(in srgb, var(--bg-primary) 55%, #000000) 100%)',
          opacity: 'var(--vignette-opacity, 0.45)',
        }}
      />

      {/* Animated Multi-Orb Gradient + Interactive Mouse Halo */}
      <div
        className="animate-first absolute top-[12%] -start-36 h-[420px] w-[420px] rounded-full blur-[125px] theme-transition"
        style={{ backgroundColor: 'var(--ambient-glow-color)' }}
      />
      <div
        className="animate-second absolute top-[20%] -end-36 h-[420px] w-[420px] rounded-full blur-[125px] theme-transition"
        style={{ backgroundColor: 'var(--ambient-glow-color)' }}
      />
      <div
        className="animate-third absolute bottom-[10%] -start-28 h-[340px] w-[340px] rounded-full blur-[120px] theme-transition"
        style={{
          background: 'color-mix(in srgb, var(--accent-secondary) 16%, transparent)',
        }}
      />
      <div
        className="animate-fourth absolute -bottom-32 end-1/4 h-[360px] w-[460px] rounded-full blur-[140px] theme-transition"
        style={{ backgroundColor: 'var(--ambient-glow-color)' }}
      />
      <motion.div
        style={{
          x: springX,
          y: springY,
          backgroundColor: 'var(--ambient-glow-color)',
        }}
        className="animate-fifth absolute top-1/3 left-1/2 -translate-x-1/2 h-[280px] w-[280px] rounded-full blur-[130px] opacity-60"
      />
    </div>
  );
}

export default AmbientBackdrop;
