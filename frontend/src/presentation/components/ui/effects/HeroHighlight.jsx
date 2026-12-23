import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils.js';

/**
 * Animated gradient highlight behind hero emphasis text + spring text entrance.
 */
export function HeroHighlight({ children, className }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [20, -5, 0] }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.span>
  );
}

export function Highlight({ children, className }) {
  return (
    <motion.span
      initial={{ backgroundSize: '0% 100%' }}
      animate={{ backgroundSize: '100% 100%' }}
      transition={{ duration: 1.1, ease: 'linear', delay: 0.25 }}
      style={{
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'left center',
        display: 'inline',
        borderRadius: 'var(--radius-button)',
        backgroundImage:
          'linear-gradient(90deg, color-mix(in srgb, var(--accent-primary) 26%, transparent), color-mix(in srgb, var(--accent-secondary) 22%, transparent))',
      }}
      className={cn('relative inline-block px-2 py-0.5', className)}
    >
      {children}
    </motion.span>
  );
}

export default HeroHighlight;
