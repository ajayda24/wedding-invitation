/**
 * GSAP INTERACTION RULES
 * ----------------------
 * A single source of truth for *how things move* across the whole invitation.
 * Every animation in the app should pull its ease / duration / scrub / spring
 * value from this module so motion feels like one coherent design language
 * rather than a pile of ad-hoc tweens.
 *
 * GSAP (incl. ScrollTrigger, ScrollSmoother and Observer) is fully free as of
 * 2025, so we register the plugins we need here, once.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Observer } from 'gsap/Observer';

let registered = false;

/** Register GSAP plugins exactly once (safe to call from multiple entry points). */
export function registerGsap(): void {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Observer);
  registered = true;
}

/** Does the user prefer reduced motion? Used to collapse timelines to end-state. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * EASES — semantic names so call sites read by intent, not by curve.
 *   entrance  → elements arriving into view
 *   exit      → elements leaving
 *   reveal    → signature, cinematic moments (envelope unfold, hero)
 *   spring    → springy UI overshoot (buttons, card pop)
 *   smooth    → linear-ish scrubbed motion tied to scroll
 */
export const EASE = {
  entrance: 'power3.out',
  exit: 'power2.in',
  reveal: 'expo.out',
  spring: 'back.out(1.7)',
  smooth: 'none',
} as const;

/** DURATIONS (seconds) — three tiers keep timing consistent. */
export const DURATION = {
  micro: 0.3, // hovers, underlines, small toggles
  standard: 0.6, // card fades, text slides
  cinematic: 1.2, // hero envelope unfold, big reveals
} as const;

/** Stagger steps for grouped reveals (e.g. detail cards, letters). */
export const STAGGER = {
  tight: 0.06,
  normal: 0.12,
  loose: 0.2,
} as const;

/**
 * @react-spring/three configs for touch/pointer physics (the "physically felt"
 * gesture response). Default = gentle lean; snap = decisive snap-to (gallery).
 */
export const SPRING = {
  default: { mass: 1, tension: 170, friction: 26 },
  gentle: { mass: 1, tension: 120, friction: 30 },
  snap: { mass: 1, tension: 300, friction: 30 },
} as const;

/**
 * ScrollTrigger presets.
 *   scrubbed  → motion linked 1:1 to scroll (camera pull-back, parallax). The
 *               numeric `scrub` adds ~1s of smoothing so it never feels twitchy.
 *   reveal    → discrete play-on-enter / reverse-on-leave (cards, text blocks).
 */
export const SCROLL = {
  scrubbed: { scrub: 1 as const },
  reveal: {
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
} as const;

/**
 * GSAP Observer preset — the heart of the "touch and wheel feel identical" rule.
 * One Observer normalises wheel, touch-drag and pointer-drag into the same
 * delta-driven callbacks (see Mobile-First Rules in config/device.ts).
 */
export const OBSERVER = {
  type: 'wheel,touch,pointer' as const,
  wheelSpeed: -1,
  tolerance: 10,
  preventDefault: false,
} as const;

export { gsap, ScrollTrigger, ScrollSmoother, Observer };
