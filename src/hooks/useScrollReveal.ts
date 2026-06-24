/**
 * useScrollReveal — fade/slide `[data-reveal]` descendants into view on scroll,
 * using the shared GSAP reveal preset (SCROLL.reveal). Honours reduced motion.
 */
import { useEffect, type RefObject } from 'react';
import {
  gsap,
  EASE,
  DURATION,
  STAGGER,
  SCROLL,
  prefersReducedMotion,
} from '../config/gsap';

export function useScrollReveal(
  scopeRef: RefObject<HTMLElement>,
  opts: { x?: number; y?: number } = {}
) {
  const { x = 0, y = 40 } = opts;

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    if (prefersReducedMotion()) return;

    let ctx: gsap.Context | undefined;
    // Defer one frame so ScrollSmoother (created in App's effect) is live first.
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const targets = scope.querySelectorAll('[data-reveal]');
        if (!targets.length) return;
        gsap.from(targets, {
          x,
          y,
          opacity: 0,
          duration: DURATION.standard,
          ease: EASE.entrance,
          stagger: STAGGER.normal,
          scrollTrigger: { trigger: scope, ...SCROLL.reveal },
        });
      }, scope);
    });

    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [scopeRef, x, y]);
}
