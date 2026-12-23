import { useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import CanvasRevealOverlay from './effects/CanvasRevealEffect.jsx';

export function Card({
  className,
  children,
  hoverable = false,
  revealOnHover = false,
  style,
  ...props
}) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if ((!hoverable && !revealOnHover) || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!hoverable && !revealOnHover) return;
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        'glass-card relative isolate overflow-hidden p-6 [&>*:not([data-spotlight])]:relative [&>*:not([data-spotlight])]:z-10',
        hoverable && 'hover:-translate-y-1 hover:shadow-2xl',
        className
      )}
      {...props}
    >
      {hoverable && (
        <div
          data-spotlight="true"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px z-0 transition-opacity duration-300"
          style={{
            borderRadius: 'var(--radius-card)',
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, var(--ambient-glow-color), color-mix(in srgb, var(--accent-secondary) 10%, transparent) 45%, transparent 75%)`,
          }}
        />
      )}
      {revealOnHover && <CanvasRevealOverlay active={spotlight.active} data-spotlight="true" />}
      {children}
    </div>
  );
}

export default Card;
