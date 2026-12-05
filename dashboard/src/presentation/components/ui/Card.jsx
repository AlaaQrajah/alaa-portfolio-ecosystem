import { useRef, useState } from 'react';
import { cn } from '../../lib/utils';

export function Card({ className, children, hoverable = false, ...props }) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!hoverable || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!hoverable) return;
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'glass-card relative isolate overflow-hidden rounded-2xl p-6 transition-all duration-300 [&>*:not([data-spotlight])]:relative [&>*:not([data-spotlight])]:z-10',
        hoverable &&
          'hover:-translate-y-1 hover:border-cyan-500/40 dark:hover:border-cyan-400/35 hover:shadow-xl hover:shadow-cyan-500/10',
        className
      )}
      {...props}
    >
      {hoverable && (
        <div
          data-spotlight="true"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px z-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(6, 182, 212, 0.14), rgba(99, 102, 241, 0.06) 45%, transparent 75%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

export default Card;
