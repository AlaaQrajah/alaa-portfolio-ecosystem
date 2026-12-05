import { motion } from 'framer-motion';
import { cn } from '../../lib/utils.js';

export function AnimatedTabs({
  tabs = [],
  activeKey,
  onSelect,
  layoutId = 'animated-tab-pill',
  size = 'md',
}) {
  const paddingClass = size === 'sm' ? 'px-3.5 py-2' : 'px-4 py-2';

  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map((tab) => {
        const isActive = activeKey === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            className={cn(
              'relative rounded-xl text-xs font-bold transition-colors cursor-pointer select-none',
              paddingClass,
              isActive
                ? 'text-white'
                : 'border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/20"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default AnimatedTabs;
