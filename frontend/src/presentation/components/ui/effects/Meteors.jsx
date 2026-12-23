import { cn } from '../../../lib/utils.js';

/**
 * Deterministic index-seeded angled meteors (zero Math.random() to keep
 * renders pure and hydration-safe). Designed to streak across a full section
 * backdrop behind foreground content, colored by the active theme accent.
 */
export function Meteors({ number = 22, className }) {
  const items = Array.from({ length: number }, (_, idx) => {
    const leftPercent = ((idx * 37 + 7) % 94) - 2;
    const topPercent = ((idx * 23 + 3) % 68) - 8;
    const delaySec = ((idx * 17) % 42) / 10;
    const durationSec = 3.2 + ((idx * 13) % 30) / 10;
    const tailWidth = 56 + ((idx * 19) % 48);
    return { idx, leftPercent, topPercent, delaySec, durationSec, tailWidth };
  });

  return (
    <div
      data-spotlight="true"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
    >
      {items.map(({ idx, leftPercent, topPercent, delaySec, durationSec, tailWidth }) => (
        <span
          key={`meteor-${idx}`}
          className={cn(
            'animate-meteor-effect absolute h-0.5 w-0.5 rounded-full opacity-0',
            className
          )}
          style={{
            top: `${topPercent}%`,
            left: `${leftPercent}%`,
            backgroundColor: 'var(--accent-secondary)',
            boxShadow: '0 0 8px 1px var(--ambient-glow-color)',
            animationDelay: `${delaySec}s`,
            animationDuration: `${durationSec}s`,
          }}
        >
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-[1.5px]"
            style={{
              width: `${tailWidth}px`,
              background:
                'linear-gradient(90deg, var(--accent-secondary), color-mix(in srgb, var(--accent-primary) 35%, transparent) 45%, transparent)',
            }}
          />
        </span>
      ))}
    </div>
  );
}

export default Meteors;
