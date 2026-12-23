import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils.js';

/**
 * Interactive 3D perspective card wrapper with elevated floating pin badge + sonar rings.
 * Uses semantic <div> (never nested <a> inside <a>) to stay 100% valid HTML.
 */
export function PinCard3D({
  children,
  pinLabel = 'Inspect',
  className,
  containerClassName,
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={cn('group/pin relative z-10 h-full', containerClassName)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Floating Pin + Sonar Rings (purely decorative) */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -top-4 z-30 flex flex-col items-center transition-all duration-500',
          hovered ? 'opacity-100 -translate-y-1' : 'opacity-0 translate-y-2'
        )}
      >
        <div
          className="relative flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold shadow-xl backdrop-blur-md"
          style={{
            borderColor: 'var(--accent-secondary)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            boxShadow: '0 8px 24px -6px var(--ambient-glow-color)',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent-secondary)' }}
          />
          <span>{pinLabel}</span>
        </div>

        {/* Stem + Glowing Dot */}
        <div
          className="h-7 w-px"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-secondary), transparent)',
          }}
        />
        <motion.div
          animate={hovered ? { scale: [0.85, 1.4, 0.85], opacity: [0.7, 0.15, 0.7] } : { opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-6 w-6 -mt-3 rounded-full border"
          style={{ borderColor: 'var(--accent-secondary)' }}
        />
      </div>

      {/* 3D Perspective Card Body */}
      <div style={{ perspective: '1000px' }} className="h-full">
        <div
          className={cn('h-full transition-transform duration-500 ease-out', className)}
          style={{
            transform: hovered
              ? 'rotateX(6deg) translateY(-4px) scale(0.985)'
              : 'rotateX(0deg) translateY(0px) scale(1)',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default PinCard3D;
