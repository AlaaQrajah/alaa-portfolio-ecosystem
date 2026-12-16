import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const sizeStyles = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
  icon: 'h-10 w-10 justify-center',
};

const variantStyleObjects = {
  primary: {
    background:
      'var(--btn-bg, linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)))',
    color: 'var(--btn-text)',
    border: '1px solid color-mix(in srgb, var(--accent-secondary) 45%, transparent)',
    boxShadow: '0 10px 26px -10px var(--ambient-glow-color)',
  },
  secondary: {
    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 42%, var(--bg-primary))',
    color: 'var(--text-primary)',
    border: '1px solid var(--card-border)',
  },
  outline: {
    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 10%, transparent)',
    color: 'var(--accent-secondary)',
    border: '1px solid color-mix(in srgb, var(--accent-secondary) 45%, transparent)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid transparent',
  },
  danger: {
    backgroundColor: '#e11d48',
    color: '#ffffff',
    border: '1px solid transparent',
  },
};

export const Button = forwardRef(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled,
    type = 'button',
    style,
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      style={{
        borderRadius: 'var(--radius-button)',
        ...(variantStyleObjects[variant] || variantStyleObjects.primary),
        ...style,
      }}
      className={cn(
        'inline-flex items-center justify-center font-semibold theme-transition hover:brightness-110 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-themeAccent/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      {...props}
    >
      {isLoading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
});

export default Button;
