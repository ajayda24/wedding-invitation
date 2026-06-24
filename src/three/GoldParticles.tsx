/**
 * GoldParticles — drifting gold dust (the "golden particle constellations").
 *
 * A single THREE.Points cloud animated in useFrame with a slow orbital rotation
 * plus per-point sin-wave vertical drift. Count obeys the Mobile-First budget
 * (2000 desktop / 800 phone). Additive blending gives the warm glow.
 */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PARTICLE_COUNT } from '../config/device';

type Props = {
  count?: number;
  radius?: number;
  color?: string;
  size?: number;
};

export default function GoldParticles({
  count = PARTICLE_COUNT.goldDust(),
  radius = 9,
  color = '#f3d98b',
  size = 0.045,
}: Props) {
  const pointsRef = useRef<THREE.Points>(null);

  // Stable random distribution in a sphere + a per-point phase for drift.
  const { positions, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Spherical-ish scatter, denser toward the centre.
      const r = radius * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases };
  }, [count, radius]);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = state.clock.elapsedTime;

    // Slow global orbit.
    pts.rotation.y = t * 0.04;

    // Per-point sin-wave vertical drift.
    const attr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const base = positions[i * 3 + 1];
      arr[i * 3 + 1] = base + Math.sin(t * 0.5 + phases[i]) * 0.15;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
