/**
 * SceneCanvas — the single persistent WebGL context, fixed full-viewport behind
 * the scrolling HTML. It renders ONE scene (the hero world) directly — no drei
 * <View>/scissor tracking, which was mis-aligned under ScrollSmoother's
 * transforms and caused the envelope to vanish + a golden smear on scroll.
 *
 * The canvas element's opacity fades from 1 → 0 across the hero's scroll range
 * (using the shared scroll store) so the hero 3D doesn't bleed behind the
 * later, HTML-only sections.
 */
import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import HeroWorld from './HeroWorld';
import { dprRange } from '../config/device';
import { CAMERA } from '../config/depthMap';
import { useScrollProgress } from '../hooks/useScrollProgress';

// Hero occupies the first section of six; fade the canvas out as it is scrolled
// past. The page has 6 sections → hero ends around 1/6 of total progress; fade
// across the back half of that so it lingers through the hero, then clears.
const FADE_START = 0.06;
const FADE_END = 0.16;

export default function SceneCanvas() {
  const progress = useScrollProgress();

  const opacity = useMemo(() => {
    if (progress <= FADE_START) return 1;
    if (progress >= FADE_END) return 0;
    return 1 - (progress - FADE_START) / (FADE_END - FADE_START);
  }, [progress]);

  return (
    <div
      className="scene-canvas"
      style={{ opacity, transition: 'opacity 0.15s linear' }}
      aria-hidden
    >
      <Canvas
        dpr={dprRange()}
        camera={{ position: [0, 0, CAMERA.start], fov: CAMERA.fov }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <HeroWorld />
      </Canvas>
    </div>
  );
}
