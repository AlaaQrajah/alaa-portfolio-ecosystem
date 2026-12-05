import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export function CountUpStat({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const raw = String(value ?? '0');
  const match = raw.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(match ? 0 : raw);

  useEffect(() => {
    if (!isInView || !match) return;

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {match ? `${display}${suffix}` : raw}
    </span>
  );
}

export default CountUpStat;
