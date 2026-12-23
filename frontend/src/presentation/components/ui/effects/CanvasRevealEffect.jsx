import { useEffect, useRef } from 'react';
import { cn } from '../../../lib/utils.js';

/**
 * Lightweight interactive dot-matrix Canvas shimmer reveal rendered on hover,
 * tinted dynamically to match the active theme accent.
 */
export function CanvasRevealOverlay({ active = false, className, ...props }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let tick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };

    resize();
    const styles = getComputedStyle(document.documentElement);
    const dotColor = styles.getPropertyValue('--accent-secondary').trim() || '#22d3ee';

    const draw = () => {
      tick += 0.06;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gap = 16;
      const cols = Math.ceil(canvas.width / gap);
      const rows = Math.ceil(canvas.height / gap);

      ctx.fillStyle = dotColor;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const wave = Math.sin(tick + c * 0.45 + r * 0.45);
          const alpha = 0.05 + Math.max(0, wave) * 0.22;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(c * gap + 8, r * gap + 8, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameId);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      data-spotlight="true"
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-500',
        active ? 'opacity-80' : 'opacity-0',
        className
      )}
      {...props}
    />
  );
}

export default CanvasRevealOverlay;
