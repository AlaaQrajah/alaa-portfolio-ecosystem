import { cn } from '../../lib/utils';

export function Card({ className, children, hoverable = false, ...props }) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-300',
        hoverable &&
          'hover:-translate-y-1 hover:border-cyan-500/40 dark:hover:border-cyan-400/35 hover:shadow-xl hover:shadow-cyan-500/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
