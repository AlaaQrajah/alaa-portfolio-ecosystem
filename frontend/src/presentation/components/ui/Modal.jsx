import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            style={{
              borderRadius: 'var(--radius-card)',
              borderColor: 'var(--card-border)',
              backgroundColor: 'color-mix(in srgb, var(--bg-surface) 30%, var(--bg-primary))',
              color: 'var(--text-primary)',
            }}
            className={cn(
              'relative z-10 w-full max-h-[90vh] overflow-y-auto border p-6 shadow-2xl backdrop-blur-xl',
              maxWidth
            )}
          >
            <div
              className="mb-5 flex items-center justify-between gap-4 border-b pb-4"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <h3 className="font-heading text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  borderRadius: 'var(--radius-button)',
                  color: 'var(--text-secondary)',
                }}
                className="p-1.5 hover:brightness-125 theme-transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default Modal;
