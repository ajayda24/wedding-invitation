/**
 * ThemeToggle — fixed top-right sun/moon button. Sits above the canvas with
 * pointer events enabled. Defaults to light; persists via the theme store.
 */
import { useTheme, toggleTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const theme = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="pointer-events-auto fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-goldink/40 bg-ivory-50/70 text-goldink backdrop-blur transition-colors hover:bg-ivory-100 dark:border-gold/40 dark:bg-night-800/70 dark:text-gold-light dark:hover:bg-night-700"
    >
      {isDark ? (
        // Sun
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        // Moon
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
