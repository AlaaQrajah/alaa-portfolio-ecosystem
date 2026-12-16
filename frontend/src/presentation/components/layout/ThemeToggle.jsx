import { Moon, Sun } from 'lucide-react';
import { useAppStore } from '../../../core/index.js';

/**
 * Light/Dark mode toggle button.
 * Switches Dark <-> Light polarity while keeping whichever theme/color is active.
 */
export function ThemeToggle({ theme: propTheme, onToggle }) {
  const storeMode = useAppStore((s) => s.mode);
  const toggleMode = useAppStore((s) => s.toggleMode);

  const handleToggle = onToggle || toggleMode;
  const isLight = propTheme ? propTheme === 'light' : storeMode === 'light';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      style={{
        borderRadius: 'var(--radius-button)',
        borderColor: 'var(--card-border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
        color: 'var(--accent-secondary)',
      }}
      className="inline-flex h-10 w-10 items-center justify-center border theme-transition hover:brightness-110 cursor-pointer"
    >
      {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}

export default ThemeToggle;
