import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { cn } from '../../../lib/utils.js';

function MovingBorderBeam({ duration = 3800, rx = '16px', ry = '16px' }) {
  const pathRef = useRef(null);
  const progress = useMotionValue(0);

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength?.();
    if (length) {
      const pxPerMs = length / duration;
      progress.set((time * pxPerMs) % length);
    }
  });

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength?.(val)?.x ?? 0);
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength?.(val)?.y ?? 0);
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none absolute h-full w-full"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <rect
          ref={pathRef}
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
        />
      </svg>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'inline-block',
          transform,
        }}
      >
        <div
          className="h-20 w-20 opacity-85"
          style={{
            background:
              'radial-gradient(var(--accent-secondary) 35%, color-mix(in srgb, var(--accent-primary) 55%, transparent) 55%, transparent 72%)',
          }}
        />
      </motion.div>
    </>
  );
}

/**
 * Container with a glowing light tracer orbiting along the SVG card perimeter.
 */
export function MovingBorderContainer({
  children,
  duration = 11000,
  className,
  containerClassName,
}) {
  return (
    <div
      className={cn('relative p-[1px] overflow-hidden theme-transition', containerClassName)}
      style={{
        borderRadius: 'var(--radius-card)',
        backgroundColor: 'color-mix(in srgb, var(--card-border) 55%, transparent)',
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <MovingBorderBeam duration={duration} rx="14px" ry="14px" />
      </div>
      <div
        className={cn('relative glass-card h-full w-full', className)}
        style={{ borderRadius: 'calc(var(--radius-card) - 1px)' }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Conic-gradient spinning Magic Button matching the active theme accents.
 */
export function MagicButton({ children, className, onClick, type = 'button', ...props }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{ borderRadius: 'var(--radius-button)' }}
      className={cn(
        'relative inline-flex h-12 overflow-hidden p-[1.5px] focus:outline-none focus:ring-2 focus:ring-themeAccent/50 cursor-pointer group',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-[-1000%] animate-[spin_2.5s_linear_infinite]"
        style={{
          background:
            'conic-gradient(from 90deg at 50% 50%, var(--accent-primary) 0%, var(--accent-secondary) 35%, var(--bg-surface) 55%, var(--accent-secondary) 80%, var(--accent-primary) 100%)',
        }}
      />
      <span
        style={{
          borderRadius: 'calc(var(--radius-button) - 1.5px)',
          background: 'var(--btn-bg)',
          color: 'var(--btn-text)',
        }}
        className="relative inline-flex h-full w-full items-center justify-center gap-2 px-6 text-sm font-bold backdrop-blur-2xl transition-all group-hover:brightness-110"
      >
        {children}
      </span>
    </button>
  );
}

export default MovingBorderContainer;
