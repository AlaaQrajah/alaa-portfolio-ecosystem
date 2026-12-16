import { cn } from '../../lib/utils';

export function Skeleton({ className }) {
  return (
    <div
      style={{
        borderRadius: 'var(--radius-button)',
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 50%, var(--bg-primary))',
      }}
      className={cn('animate-pulse', className)}
    />
  );
}

export default Skeleton;
