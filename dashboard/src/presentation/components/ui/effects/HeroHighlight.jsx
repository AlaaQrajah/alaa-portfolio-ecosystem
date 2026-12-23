import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils.js';

export function HeroHighlight({ children, className }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: [18, -4, 0] }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.span>
  );
}

export default HeroHighlight;
