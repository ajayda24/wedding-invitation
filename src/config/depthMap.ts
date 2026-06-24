/**
 * SCROLL PARALLAX DEPTH MAP
 * -------------------------
 * The single table that defines *depth* for the whole experience. Each layer
 * is placed at a Z position in the 3D world and given a `speed` multiplier — a
 * parallax factor applied to scroll-driven movement. speed = 1 moves with the
 * scroll; smaller values drift slower, reading as "further away".
 *
 * Both worlds read from here:
 *   • R3F  → useFrame / spring positions use `z`.
 *   • GSAP → ScrollTrigger scrub tweens multiply scroll delta by `speed`.
 *
 * Keeping it in one typed map means depth is tunable from a single place and
 * stays consistent between the DOM-driven and frame-driven layers.
 */

export type DepthLayer = {
  /** World-space Z. More negative = further from camera. */
  z: number;
  /** Parallax speed multiplier (0 = static backdrop, 1 = moves with scroll). */
  speed: number;
  /** Which section(s) the layer belongs to — documentation/lookup aid. */
  section: string;
};

export const DEPTH = {
  /** Foreground gold dust — closest, full speed. Present across sections. */
  particles: { z: 0, speed: 1.0, section: 'all' },

  /** Hero envelope — just behind the particles; shrinks on camera pull-back. */
  envelope: { z: -2, speed: 1.0, section: 'hero' },

  /** Floating mosque dome — mid distance. */
  dome: { z: -6, speed: 0.6, section: 'event-details' },

  /** Three star layers at increasing depth → true multi-speed parallax. */
  starNear: { z: -10, speed: 0.4, section: 'couple-story' },
  starMid: { z: -18, speed: 0.25, section: 'couple-story' },
  starFar: { z: -30, speed: 0.12, section: 'couple-story' },

  /** Curved photo arc. */
  gallery: { z: -5, speed: 0.7, section: 'gallery' },

  /** Crescent moon backdrop behind the RSVP form. */
  crescent: { z: -12, speed: 0.3, section: 'rsvp' },
} as const satisfies Record<string, DepthLayer>;

export type DepthKey = keyof typeof DEPTH;

/**
 * CAMERA RIG
 * Default camera Z and the hero pull-back range. As the user scrolls past the
 * hero, ScrollTrigger lerps camera.z from `heroStart` → `heroEnd`, so the
 * envelope appears to recede into the night sky.
 */
export const CAMERA = {
  fov: 45,
  start: 6, // initial camera.z at top of page
  heroPullback: { from: 6, to: 16 }, // camera.z over the hero scroll range
} as const;

/** Helper: convert a scroll progress [0..1] + layer into a parallax Y offset. */
export function parallaxOffset(progress: number, layer: DepthKey, range = 8): number {
  return progress * range * DEPTH[layer].speed;
}
