import { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { resolveActiveThemeSpec, useAppStore } from '../../../../core/index.js';

function hexToRgbNormalized(hex) {
  const clean = String(hex || '#06B6D4').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function mixRgb(rgbA, rgbB, weightB = 0.5) {
  const wA = 1 - weightB;
  return [
    rgbA[0] * wA + rgbB[0] * weightB,
    rgbA[1] * wA + rgbB[1] * weightB,
    rgbA[2] * wA + rgbB[2] * weightB,
  ];
}

/**
 * Interactive & auto-rotating 3D WebGL Globe powered by `cobe` v2.
 * Uses a dedicated fresh `<canvas>` per mount (safe under React 19 StrictMode),
 * delta-timed `requestAnimationFrame` calling `globe.update({ phi })`,
 * and mouse/touch drag-to-spin physics.
 */
export function Globe({ className = '', size = 320, speed = 0.008 }) {
  const hostRef = useRef(null);
  const pointerDownX = useRef(null);
  const dragDelta = useRef(0);
  const velocity = useRef(0);
  const [dragging, setDragging] = useState(false);

  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    host.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', 'Interactive 3D Global Availability');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    host.appendChild(canvas);

    const spec = resolveActiveThemeSpec(themeId, mode);
    const isLight = mode === 'light';
    const accentRgb = hexToRgbNormalized(spec.shades[3]);
    const brightRgb = hexToRgbNormalized(spec.shades[4]);

    const baseRgb = isLight
      ? mixRgb([0.82, 0.88, 0.94], accentRgb, 0.22)
      : mixRgb([0.38, 0.45, 0.52], brightRgb, 0.45);
    const markerRgb = isLight ? hexToRgbNormalized(spec.shades[2]) : brightRgb;
    const glowRgb = accentRgb;

    let phi = 0.45;
    let currentSize = Math.max(120, host.offsetWidth || size);
    let globe = null;
    let frameId = 0;
    let lastTime = performance.now();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const nextWidth = Math.max(120, host.offsetWidth || size);
            if (Math.abs(nextWidth - currentSize) > 2) {
              currentSize = nextWidth;
              globe?.update?.({
                width: currentSize,
                height: currentSize,
              });
            }
          })
        : null;
    resizeObserver?.observe(host);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: currentSize,
        height: currentSize,
        phi,
        theta: 0.28,
        dark: isLight ? 0.12 : 1,
        diffuse: 1.85,
        mapSamples: 16000,
        mapBrightness: isLight ? 5.2 : 8.5,
        baseColor: baseRgb,
        markerColor: markerRgb,
        glowColor: glowRgb,
        arcColor: markerRgb,
        arcWidth: 0.45,
        arcHeight: 0.26,
        markers: [
          { location: [35.93, 36.63], size: 0.085 },
          { location: [52.37, 4.89], size: 0.065 },
        ],
        arcs: [{ from: [35.93, 36.63], to: [52.37, 4.89] }],
      });

      const animate = (now) => {
        const dtFrames = Math.min((now - lastTime) / 16.6667, 4);
        lastTime = now;

        if (pointerDownX.current === null) {
          phi += speed * dtFrames + velocity.current;
          velocity.current *= 0.92;
        } else {
          phi += dragDelta.current;
          velocity.current = dragDelta.current * 0.5;
          dragDelta.current = 0;
        }

        globe?.update?.({ phi });
        frameId = requestAnimationFrame(animate);
      };

      frameId = requestAnimationFrame(animate);
    } catch {
      // Graceful no-op when WebGL context is unavailable
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      globe?.destroy?.();
      host.innerHTML = '';
    };
  }, [themeId, mode, size, speed]);

  const handlePointerDown = (e) => {
    pointerDownX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (pointerDownX.current === null) return;
    const delta = e.clientX - pointerDownX.current;
    pointerDownX.current = e.clientX;
    dragDelta.current = delta * 0.008;
  };

  const handlePointerEnd = () => {
    pointerDownX.current = null;
    setDragging(false);
  };

  return (
    <div
      ref={hostRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`relative aspect-square shrink-0 select-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
}

export { Globe as Globe3D };
export default Globe;
