/**
 * MOBILE-FIRST RULES
 * ------------------
 * Centralised performance + input policy so every component degrades the same
 * way on phones. Consumed by SceneCanvas (dpr), GoldParticles (count) and the
 * tilt / gesture hooks (input model).
 *
 *   1. R3F canvas dpr is capped at 1.5 on mobile (2 on desktop).
 *   2. Particle counts drop to 800 below 768px (from 2000).
 *   3. Pointer tilt is replaced by DeviceOrientation gyroscope on mobile.
 *   4. GSAP Observer handles touch-swipe and mouse-wheel identically.
 *   5. prefers-reduced-motion collapses heavy motion.
 */

export const MOBILE_BREAKPOINT = 768;

/** True when the viewport is phone-width. Guarded for SSR safety. */
export function isMobileViewport(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;
}

/** True when the primary pointer is coarse (touch) — distinguishes phone from narrow desktop. */
export function isCoarsePointer(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: coarse)').matches
  );
}

/** Rule 1 — device-pixel-ratio clamp passed straight to <Canvas dpr={...} />. */
export function dprRange(): [number, number] {
  return isMobileViewport() ? [1, 1.5] : [1, 2];
}

/** Rule 2 — particle budgets. Read by GoldParticles and the RSVP confetti burst. */
export const PARTICLE_COUNT = {
  goldDust: () => (isMobileViewport() ? 800 : 2000),
  confetti: () => (isMobileViewport() ? 300 : 600),
} as const;

/** Rule 3 — which tilt input model applies on this device. */
export function tiltMode(): 'gyro' | 'pointer' {
  return isCoarsePointer() ? 'gyro' : 'pointer';
}

/**
 * Rule 3 (iOS) — Safari requires a user-gesture-triggered permission prompt
 * before DeviceOrientationEvent fires. Returns true if granted (or not needed).
 */
export async function requestGyroPermission(): Promise<boolean> {
  const DOE = window.DeviceOrientationEvent as
    | (typeof window.DeviceOrientationEvent & {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      })
    | undefined;
  if (DOE && typeof DOE.requestPermission === 'function') {
    try {
      const res = await DOE.requestPermission();
      return res === 'granted';
    } catch {
      return false;
    }
  }
  // Non-iOS browsers expose orientation without an explicit prompt.
  return true;
}
