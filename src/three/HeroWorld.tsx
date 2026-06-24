/**
 * HeroWorld — the hero's 3D, rendered directly into the single persistent
 * canvas (no drei <View>, no scissor tracking). The golden envelope unfolds on
 * load inside a field of gold dust, lit by a procedural (network-free)
 * environment. A ScrollTrigger pulls the camera back across the hero's scroll
 * range so the envelope recedes; the canvas itself fades out past the hero
 * (handled in SceneCanvas), so this content never bleeds behind later sections.
 */
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import Envelope from './Envelope';
import GoldParticles from './GoldParticles';
import { CAMERA } from '../config/depthMap';
import { gsap, ScrollTrigger } from '../config/gsap';
import { useTheme } from '../hooks/useTheme';
import { useIsMobile } from '../hooks/useIsMobile';

/** Drives camera.z back over the hero's scroll range (uses the canvas camera). */
function CameraPullback() {
  const camera = useThree((s) => s.camera);

  useEffect(() => {
    const { from, to } = CAMERA.heroPullback;
    // Defer one frame so ScrollSmoother (created in App's effect) is live first.
    let st: ScrollTrigger | undefined;
    const raf = requestAnimationFrame(() => {
      camera.position.z = from;
      st = ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          camera.position.z = gsap.utils.interpolate(from, to, self.progress);
        },
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      st?.kill();
    };
  }, [camera]);

  return null;
}

export default function HeroWorld() {
  const theme = useTheme();
  const isDark = theme === 'dark';
  const isMobile = useIsMobile();

  return (
    <>
      <CameraPullback />

      {/* Lighting — a touch brighter on ivory so the gold envelope reads well. */}
      <ambientLight intensity={isDark ? 0.35 : 0.7} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={isDark ? 1.6 : 2.1}
        color="#fff4d6"
      />
      <pointLight
        position={[-5, -2, 3]}
        intensity={isDark ? 30 : 18}
        color="#d4af37"
        distance={20}
      />

      {/* Procedural env map (built from lightformers — no network fetch). */}
      <Environment resolution={256}>
        <Lightformer intensity={isDark ? 2 : 2.4} position={[0, 3, 4]} scale={[6, 3, 1]} color="#f3d98b" />
        <Lightformer intensity={1} position={[-4, 0, 2]} scale={[3, 6, 1]} color={isDark ? '#7a6cff' : '#fff1cf'} />
        <Lightformer intensity={1} position={[4, -1, 2]} scale={[3, 6, 1]} color="#ffd27a" />
      </Environment>

      <GoldParticles theme={theme} />
      {/* Smaller + lifted on mobile so it's fully visible up top with the
          names clear below (avoids clipping the card on narrow screens). */}
      <Envelope scale={isMobile ? 0.45 : 0.62} posY={isMobile ? 1.0 : 0.95} />
    </>
  );
}
