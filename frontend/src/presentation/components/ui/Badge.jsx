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
    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 22%, transparent)',
    color: 'var(--text-primary)',
    borderColor: 'color-mix(in srgb, var(--accent-secondary) 45%, transparent)',
  },
  amber: {
    backgroundColor: 'color-mix(in srgb, var(--accent-secondary) 18%, transparent)',
    color: 'var(--accent-secondary)',
    borderColor: 'color-mix(in srgb, var(--accent-secondary) 35%, transparent)',
  },
  rose: {
    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
    color: 'var(--text-primary)',
    borderColor: 'color-mix(in srgb, var(--accent-primary) 40%, transparent)',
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
