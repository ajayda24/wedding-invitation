/**
 * Theme store — light / dark with a default of LIGHT.
 *
 * Modelled on the external store in useScrollProgress.ts so both React
 * components (reactive) and useFrame 3D code (imperative) can read it. The
 * choice persists to localStorage and toggles the `dark` class on
 * <html> (Tailwind darkMode: 'class').
 */
import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'wedding-theme';
type Listener = () => void;
const listeners = new Set<Listener>();

function readInitial(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'dark' ? 'dark' : 'light'; // default light
}

const state = { theme: readInitial() as Theme };

function apply(theme: Theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

// Ensure the DOM class matches on module load (complements the no-flash
// inline script in index.html).
apply(state.theme);

export function getTheme(): Theme {
  return state.theme;
}

export function setTheme(theme: Theme): void {
  if (state.theme === theme) return;
  state.theme = theme;
  apply(theme);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore storage failures (private mode etc.) */
  }
  listeners.forEach((l) => l());
}

export function toggleTheme(): void {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
}

/** Reactive read — re-renders the component when the theme changes. */
export function useTheme(): Theme {
  const [theme, setThemeState] = useState(state.theme);
  useEffect(() => {
    const listener = () => setThemeState(state.theme);
    listeners.add(listener);
    listener();
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return theme;
}
