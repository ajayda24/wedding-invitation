/**
 * RotatingWire — a slowly rotating wireframe primitive. Used as the placeholder
 * for the floating mosque dome (Section 2) and the crescent backdrop (Section 6)
 * until their bespoke shader/geometry scenes are built.
 */
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type Props = {
  shape?: 'ico' | 'torus' | 'sphere';
  color?: string;
  scale?: number;
  z?: number;
};

export default function RotatingWire({
  shape = 'ico',
  color = '#d4af37',
  scale = 1.6,
  z = 0,
}: Props) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    m.rotation.y = t * 0.25;
    m.rotation.x = Math.sin(t * 0.3) * 0.2;
    m.position.y = Math.sin(t * 0.6) * 0.15; // gentle float
  });

  return (
    <mesh ref={ref} position={[0, 0, z]} scale={scale}>
      {shape === 'ico' && <icosahedronGeometry args={[1, 1]} />}
      {shape === 'torus' && <torusGeometry args={[1, 0.35, 16, 60]} />}
      {shape === 'sphere' && <sphereGeometry args={[1, 24, 24]} />}
      <meshStandardMaterial
        color={color}
        wireframe
        metalness={0.6}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}
