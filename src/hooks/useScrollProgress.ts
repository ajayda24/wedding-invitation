/**
 * Scroll progress bridge.
 * ScrollSmoother owns the scroll position in the DOM world; R3F scenes live in
 * the frame loop. This tiny external store lets useFrame read the *current*
 * global scroll progress [0..1] without React re-renders, plus a hook for
 * components that do want to re-render on change.
 */
import { useEffect, useState } from 'react';

type Listener = () => void;

const state = {
  /** Whole-page scroll progress, 0 (top) .. 1 (bottom). */
  progress: 0,
  /** Raw scrollTop in px (useful for parallax math). */
  scrollY: 0,
};

const listeners = new Set<Listener>();

/** Called by the ScrollSmoother onUpdate in App.tsx. */
export function setScrollProgress(progress: number, scrollY: number): void {
  state.progress = progress;
  state.scrollY = scrollY;
  listeners.forEach((l) => l());
}

/** Imperative read — call inside useFrame to avoid re-renders. */
export function getScrollProgress(): number {
  return state.progress;
}

export function getScrollY(): number {
  return state.scrollY;
}

/** Reactive read — re-renders the component when scroll progress changes. */
export function useScrollProgress(): number {
  const [p, setP] = useState(state.progress);
  useEffect(() => {
    const listener = () => setP(state.progress);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return p;
}
