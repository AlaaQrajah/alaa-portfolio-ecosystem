import { cn } from '../../lib/utils';

const badgeStyles = {
  default: {
    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
    color: 'var(--text-primary)',
    borderColor: 'var(--card-border)',
  },
  cyan: {
    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 18%, transparent)',
    color: 'var(--accent-secondary)',
    borderColor: 'color-mix(in srgb, var(--accent-secondary) 38%, transparent)',
  },
  indigo: {
    backgroundColor: 'color-mix(in srgb, var(--accent-secondary) 16%, transparent)',
    color: 'var(--text-primary)',
    borderColor: 'color-mix(in srgb, var(--accent-primary) 45%, transparent)',
  },
  emerald: {
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    color: 'var(--text-primary)',
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  amber: {
    backgroundColor: 'rgba(245, 158, 11, 0.16)',
    color: 'var(--text-primary)',
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  rose: {
    backgroundColor: 'rgba(244, 63, 94, 0.16)',
    color: 'var(--text-primary)',
    borderColor: 'rgba(244, 63, 94, 0.4)',
  },
};

export function Badge({ className, variant = 'default', style, children, ...props }) {
  return (
    <span
      style={{
        ...(badgeStyles[variant] || badgeStyles.default),
        ...style,
      }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide theme-transition',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
