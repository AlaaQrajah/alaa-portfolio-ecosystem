import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const Textarea = forwardRef(function Textarea(
  { label, error, className, id, rows = 4, style, ...props },
  ref
) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold uppercase tracking-wider"
          style={{ color: 'var(--text-secondary)' }}
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        style={{
          borderRadius: 'var(--radius-button)',
          borderColor: error ? '#f43f5e' : 'var(--card-border)',
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 24%, var(--bg-primary))',
          color: 'var(--text-primary)',
          ...style,
        }}
        className={cn(
          'w-full border px-4 py-2.5 text-sm placeholder:opacity-55 focus:outline-none focus:ring-2 focus:ring-themeAccent/30 theme-transition resize-y',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
    </div>
  );
});

export default Textarea;
