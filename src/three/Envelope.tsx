/**
 * Envelope — the signature hero moment. A sealed golden envelope that, on load,
 * unfolds: the flap swings open (expo.out) and the invitation card rises out
 * with a springy back.out overshoot. Built procedurally from primitives so it
 * needs no external model.
 */
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { gsap, EASE, DURATION, prefersReducedMotion } from '../config/gsap';

const GOLD = '#d4af37';
const GOLD_LIGHT = '#f3d98b';
const CARD = '#f6efe0';

const BODY_W = 3;
const BODY_H = 2;

export default function Envelope() {
  const flapRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Group>(null);

  // Triangular flap geometry (hinged along its top edge at y = 0).
  const flapGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-BODY_W / 2, 0);
    shape.lineTo(BODY_W / 2, 0);
    shape.lineTo(0, -BODY_H / 2 - 0.05);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, []);

  useEffect(() => {
    const flap = flapRef.current;
    const card = cardRef.current;
    if (!flap || !card) return;

    // Reduced motion → jump straight to the opened/revealed end-state.
    if (prefersReducedMotion()) {
      flap.rotation.x = -2.7;
      card.position.set(0, 1.7, 0.35);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(flap, { rotationX: 0 });
      gsap.set(card.position, { y: 0, z: -0.05 });

      const tl = gsap.timeline({ delay: 0.4 });
      // 1. Flap swings open.
      tl.to(flap.rotation, {
        x: -2.7,
        duration: DURATION.cinematic,
        ease: EASE.reveal,
      });
      // 2. Card rises out with a spring overshoot, easing forward.
      tl.to(
        card.position,
        { y: 1.7, duration: DURATION.cinematic, ease: EASE.spring },
        '-=0.5'
      );
      tl.to(
        card.position,
        { z: 0.35, duration: DURATION.standard, ease: EASE.entrance },
        '<'
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <group>
      {/* Envelope back panel. */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[BODY_W, BODY_H, 0.06]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.9}
          roughness={0.28}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Invitation card — starts hidden behind the body, rises out. */}
      <group ref={cardRef} position={[0, 0, -0.05]}>
        <mesh>
          <planeGeometry args={[BODY_W - 0.4, BODY_H - 0.2]} />
          <meshStandardMaterial color={CARD} roughness={0.6} metalness={0.05} />
        </mesh>
        {/* A thin gold border line on the card. */}
        <mesh position={[0, 0, 0.001]}>
          <ringGeometry args={[0.78, 0.8, 64]} />
          <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Front pocket — hides the card's lower half. */}
      <mesh position={[0, -0.2, 0.02]}>
        <boxGeometry args={[BODY_W, BODY_H - 0.4, 0.04]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.9}
          roughness={0.3}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Hinged flap. */}
      <group ref={flapRef} position={[0, BODY_H / 2, 0.02]}>
        <mesh geometry={flapGeo}>
          <meshStandardMaterial
            color={GOLD_LIGHT}
            metalness={0.9}
            roughness={0.25}
            side={THREE.DoubleSide}
            envMapIntensity={1.4}
          />
        </mesh>
        {/* Wax-seal disc at the flap tip (cylinder rotated to face the camera). */}
        <mesh position={[0, -BODY_H / 2 + 0.1, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
          <meshStandardMaterial color={'#8a1f2b'} metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
