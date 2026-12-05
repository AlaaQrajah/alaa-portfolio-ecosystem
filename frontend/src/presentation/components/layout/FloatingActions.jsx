import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';

export function FloatingActions({ whatsAppUrl, backToTopLabel = 'Back to top' }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 end-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            aria-label={backToTopLabel}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg text-slate-700 dark:text-slate-200 shadow-lg hover:border-cyan-500 hover:text-cyan-500 transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {whatsAppUrl && (
        <motion.a
          href={whatsAppUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-lg shadow-emerald-500/30"
        >
          <span className="absolute inset-0 rounded-2xl bg-emerald-400/40 animate-ping opacity-40 group-hover:opacity-0" />
          <MessageCircle className="relative h-5 w-5" />
        </motion.a>
      )}
    </div>
  );
}

export default FloatingActions;
