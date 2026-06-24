# Aisha & Yusuf — Luxury Muslim Wedding Invitation

An immersive 3D scroll experience: not a website *with* 3D elements, but a 3D
world that *contains* the invitation. Guests scroll through a night sky of
floating Islamic geometry and golden particle constellations, with the signature
hero moment of a golden envelope unfolding to reveal the invitation.

> **Status — Pass 1 (Foundation + Hero).** The full project, the 3D-scroll
> architecture, and the three rule systems below are complete, and **Section 1
> (Hero)** is fully built. Sections 2–6 are wired scaffolds with `TODO(next pass)`
> notes marking the bespoke scenes still to build.

## Tech stack

React + Vite + TypeScript · React Three Fiber + Drei · GSAP (ScrollSmoother /
ScrollTrigger / Observer) · @react-spring/three · @use-gesture/react · Leva
(dev only) · Tailwind (overlay UI only) · Fonts: Cormorant Garamond, DM Sans,
Amiri.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
npm run preview
```

## Architecture: one canvas, GSAP-driven scroll

A **single** fixed, full-viewport `<Canvas>` ([`three/SceneCanvas.tsx`](src/three/SceneCanvas.tsx))
hosts every scene via drei's `<View>`. Each [`Section`](src/sections/Section.tsx)
renders a `<View>` that is scissored to that section's on-screen box, plus a
Tailwind HTML overlay sharing the exact same scroll box. This keeps one WebGL
context (good perf) while giving each section its own scene.

Scrolling is owned by **GSAP ScrollSmoother** (set up in [`App.tsx`](src/App.tsx)),
which forwards progress into a tiny external store
([`hooks/useScrollProgress.ts`](src/hooks/useScrollProgress.ts)) that 3D scenes
read inside `useFrame` without React re-renders. **ScrollTrigger** drives
scroll-linked animation; **Observer** normalises wheel + touch into identical
deltas.

## The three rule systems

These are the explicit deliverables, each encoded as a reusable module so the
whole experience moves as one coherent design language.

### 1. GSAP Interaction Rules — [`src/config/gsap.ts`](src/config/gsap.ts)
Single registration point + motion tokens: semantic **eases** (`entrance`,
`exit`, `reveal`, `spring`), three **duration** tiers (micro / standard /
cinematic), **stagger** steps, **spring** configs for `@react-spring/three`,
**ScrollTrigger** presets (scrubbed vs discrete reveal), the **Observer** preset
(`wheel,touch,pointer`), and a `prefersReducedMotion()` guard.

### 2. Scroll Parallax Depth Map — [`src/config/depthMap.ts`](src/config/depthMap.ts)
One typed table assigning every scene layer a world-space **Z** and a parallax
**speed** multiplier, consumed by both `useFrame` (positions) and ScrollTrigger
(scroll-delta scaling). Also holds the camera rig + hero pull-back range.

| Layer | Z | Speed× |
|---|---|---|
| Foreground particles | 0 | 1.0 |
| Hero envelope | −2 | 1.0 |
| Mosque dome | −6 | 0.6 |
| Star layers A/B/C | −10 / −18 / −30 | 0.4 / 0.25 / 0.12 |
| Crescent backdrop | −12 | 0.3 |

### 3. Mobile-First Rules — [`src/config/device.ts`](src/config/device.ts) + hooks
- Canvas **dpr** capped at `1.5` on mobile (`2` desktop).
- **Particle count** drops to `800` below 768px (from `2000`).
- **Tilt input**: pointer on desktop → `DeviceOrientationEvent` gyroscope on
  mobile (with the iOS permission gate), via
  [`hooks/useDeviceTilt.ts`](src/hooks/useDeviceTilt.ts).
- GSAP **Observer** makes touch-swipe and mouse-wheel behave identically.
- `prefers-reduced-motion` collapses heavy motion to end-states.

## Content

All copy, dates, and asset paths live in one typed file:
[`src/data/content.ts`](src/data/content.ts). Swapping in the real wedding
details = editing that single file.

## Assets to supply

- Gallery photos → `public/assets/gallery/` (referenced from `content.gallery`).
- Ambient oud track → `public/assets/audio/` (referenced from `content.audio`).

## Next pass (Sections 2–6)

Floating shader dome + pointer/gyro lean · 3-layer parallax starfield with gold
shimmer wave · draggable photo arc with snap-to-photo · SVG gold-border draw on
the location card · crescent moon + focus underlines + success particle burst on
RSVP · ambient audio toggle.
