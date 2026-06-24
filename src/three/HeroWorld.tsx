/**
 * HeroWorld — the hero's 3D, rendered directly into the single persistent
 * canvas (no drei <View>, no scissor tracking). The golden mihrab arch reveals
 * on load inside a field of gold dust, lit by a procedural (network-free)
 * environment. A ScrollTrigger pulls the camera back across the hero's scroll
 * range so the arch recedes; the canvas itself fades out past the hero
 * (handled in SceneCanvas), so this content never bleeds behind later sections.
 */
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import MihrabArch from './MihrabArch';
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

      {/* Lighting — a touch brighter on ivory so the gold arch reads well.
          A frontal key keeps the flat arch band from going dark at its edges. */}
      <ambientLight intensity={isDark ? 0.4 : 0.75} />
      <directionalLight
        position={[3, 5, 6]}
        intensity={isDark ? 1.8 : 2.2}
        color="#fff4d6"
      />
      <pointLight
        position={[-4, -1, 4]}
        intensity={isDark ? 26 : 16}
        color="#d4af37"
        distance={22}
      />
      <pointLight
        position={[4, 2, 4]}
        intensity={isDark ? 18 : 12}
        color="#f3d98b"
        distance={22}
      />

      {/* Procedural env map (built from lightformers — no network fetch). */}
      <Environment resolution={256}>
        <Lightformer intensity={isDark ? 2 : 2.4} position={[0, 3, 4]} scale={[6, 3, 1]} color="#f3d98b" />
        <Lightformer intensity={1} position={[-4, 0, 2]} scale={[3, 6, 1]} color={isDark ? '#7a6cff' : '#fff1cf'} />
        <Lightformer intensity={1} position={[4, -1, 2]} scale={[3, 6, 1]} color="#ffd27a" />
      </Environment>

      <GoldParticles theme={theme} />
      {/* Pointed mihrab arch framing the names. Smaller on mobile so the full
          arch stays on-screen (narrow viewports clip a wide arch otherwise). */}
      <MihrabArch
        theme={theme}
        scale={isMobile ? 0.95 : 1.3}
        posY={isMobile ? 0.62 : 0.45}
      />
    </>
  );
}
