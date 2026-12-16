import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--text-primary))',
        boxShadow: '0 0 12px var(--ambient-glow-color)',
      }}
      className="fixed top-0 inset-x-0 z-50 h-[3px] origin-left rtl:origin-right"
    />
  );
}

export default ScrollProgress;
