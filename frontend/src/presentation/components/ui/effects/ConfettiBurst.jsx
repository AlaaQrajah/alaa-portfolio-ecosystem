import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PARTICLE_OFFSETS = [
  { x: -64, y: -58, r: -140, size: 7 },
  { x: -38, y: -82, r: 90, size: 6 },
  { x: -12, y: -92, r: -75, size: 8 },
  { x: 18, y: -86, r: 120, size: 6 },
  { x: 46, y: -74, r: -110, size: 7 },
  { x: 68, y: -52, r: 155, size: 6 },
  { x: -52, y: -30, r: 65, size: 5 },
  { x: 54, y: -26, r: -95, size: 5 },
  { x: -24, y: -54, r: 130, size: 6 },
  { x: 28, y: -48, r: -60, size: 7 },
];

/**
 * React 19-safe Framer Motion particle confetti burst dynamically colored
 * by the active theme's accent palette.
 */
export function ConfettiBurst({ triggerKey = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!triggerKey) return;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {visible && (
        <div
          key={triggerKey}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2"
        >
          {PARTICLE_OFFSETS.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x * 1.4,
                y: p.y * 1.35,
                scale: [0.6, 1.15, 0.3],
                opacity: [1, 1, 0],
                rotate: p.r,
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute rounded-sm"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor:
                  idx % 3 === 0
                    ? 'var(--accent-primary)'
                    : idx % 3 === 1
                      ? 'var(--accent-secondary)'
                      : 'var(--text-primary)',
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

export default ConfettiBurst;
