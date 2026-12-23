import { motion } from 'framer-motion';
import { cn } from '../../lib/utils.js';

export function AnimatedTabs({
  tabs = [],
  activeKey,
  onSelect,
  layoutId = 'animated-tab-pill',
  size = 'md',
}) {
  const paddingClass = size === 'sm' ? 'px-3 py-1.5 whitespace-nowrap' : 'px-4 py-2 whitespace-nowrap';

  return (
    <div className="flex flex-wrap lg:flex-nowrap gap-1.5">
      {tabs.map((tab) => {
        const isActive = activeKey === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            style={{
              borderRadius: 'var(--radius-button)',
              color: isActive ? 'var(--btn-text)' : 'var(--text-secondary)',
              borderColor: isActive ? 'transparent' : 'var(--card-border)',
              backgroundColor: isActive
                ? 'transparent'
                : 'color-mix(in srgb, var(--bg-surface) 34%, var(--bg-primary))',
            }}
            className={cn(
              'relative border text-xs font-bold theme-transition cursor-pointer select-none hover:brightness-110',
              paddingClass
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 shadow-md"
                style={{
                  borderRadius: 'var(--radius-button)',
                  background:
                    'var(--btn-bg, linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)))',
                }}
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
