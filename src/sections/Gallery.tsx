/**
 * Section 4 — Gallery. (SCAFFOLD)
 * Placeholder scene: empty photo frames arranged in a curved arc in 3D space,
 * one per gallery slot in content.ts. Renders as plain frames until real photos
 * are supplied (we deliberately do NOT load the not-yet-existing image files).
 *
 * TODO(next pass): map the supplied photos as textured PlaneGeometry, add
 * useGesture (@use-gesture/react) drag-to-rotate the arc with a SPRING.snap
 * snap-to-nearest, and GSAP-scale the selected plane to fill the screen.
 */
import Section from './Section';
import BasicRig from '../three/BasicRig';
import { content } from '../data/content';

function PhotoArc() {
  const n = content.gallery.length;
  const radius = 5;
  const spread = Math.PI * 0.7; // arc angle

  return (
    <group position={[0, 0, -1]}>
      {content.gallery.map((_, i) => {
        const a = -spread / 2 + (spread * i) / (n - 1);
        const x = Math.sin(a) * radius;
        const z = -Math.cos(a) * radius + radius;
        return (
          <mesh key={i} position={[x, 0, z]} rotation={[0, -a, 0]}>
            <planeGeometry args={[1.6, 2.2]} />
            <meshStandardMaterial
              color="#101329"
              metalness={0.3}
              roughness={0.6}
              emissive="#d4af37"
              emissiveIntensity={0.04}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Scene() {
  return (
    <BasicRig>
      <PhotoArc />
    </BasicRig>
  );
}

export default function Gallery() {
  return (
    <Section id="gallery" scene={<Scene />}>
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-4xl sm:text-6xl text-gold-light text-glow-gold">
          Moments
        </h2>
        <p className="mt-4 text-sm tracking-[0.2em] text-gold/60">
          Drag to explore — photos coming soon
        </p>
      </div>
    </Section>
  );
}
