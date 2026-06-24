/**
 * Envelope — the signature hero moment. A sealed golden envelope that, on load,
 * unfolds: the flap swings open (expo.out) and the invitation card rises out
 * with a springy back.out overshoot. Built procedurally from primitives so it
 * needs no external model.
 *
 * Sized + lifted to sit in the UPPER part of a portrait hero, so the overlay
 * text reads cleanly in the lower half.
 */
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { gsap, EASE, DURATION, prefersReducedMotion } from '../config/gsap';

const GOLD = '#d4af37';
const GOLD_LIGHT = '#f3d98b';
const GOLD_DARK = '#a87f29';
const CARD = '#f6efe0';

const BODY_W = 2.4;
const BODY_H = 1.7;
const CARD_W = BODY_W - 0.34;
const CARD_H = BODY_H - 0.18;
const CARD_RISE = BODY_H * 0.78;

type EnvelopeProps = {
  /** Overall scale of the envelope (smaller on mobile). */
  scale?: number;
  /** World Y position (lifted higher on mobile to clear the hero text). */
  posY?: number;
};

export default function Envelope({ scale = 0.62, posY = 0.95 }: EnvelopeProps) {
  const flapRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Group>(null);

  // Triangular flap geometry (hinged along its top edge at y = 0).
  const flapGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-BODY_W / 2, 0);
    shape.lineTo(BODY_W / 2, 0);
    shape.lineTo(0, -BODY_H / 2 - 0.04);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, []);

  useEffect(() => {
    const flap = flapRef.current;
    const card = cardRef.current;
    if (!flap || !card) return;

    // Reduced motion → jump straight to the opened/revealed end-state.
    if (prefersReducedMotion()) {
      flap.rotation.x = -2.95;
      card.position.set(0, CARD_RISE, 0.3);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(flap, { rotationX: 0 });
      gsap.set(card.position, { y: 0, z: -0.05 });

      const tl = gsap.timeline({ delay: 0.4 });
      // 1. Flap swings open.
      tl.to(flap.rotation, {
        x: -2.95,
        duration: DURATION.cinematic,
        ease: EASE.reveal,
      });
      // 2. Card rises out with a spring overshoot, easing forward.
      tl.to(
        card.position,
        { y: CARD_RISE, duration: DURATION.cinematic, ease: EASE.spring },
        '-=0.5'
      );
      tl.to(
        card.position,
        { z: 0.3, duration: DURATION.standard, ease: EASE.entrance },
        '<'
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <group position={[0, posY, 0]} scale={scale}>
      {/* Envelope back panel. */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[BODY_W, BODY_H, 0.06]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.3} envMapIntensity={1.2} />
      </mesh>

      {/* Invitation card — starts hidden behind the body, rises out.
          A gold backing plane peeks out as a thin border around the cream card. */}
      <group ref={cardRef} position={[0, 0, -0.05]}>
        <mesh>
          <planeGeometry args={[CARD_W + 0.08, CARD_H + 0.08]} />
          <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} envMapIntensity={1.3} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[CARD_W, CARD_H]} />
          <meshStandardMaterial color={CARD} roughness={0.65} metalness={0.04} />
        </mesh>
        {/* Small monogram ring, centred on the card. */}
        <mesh position={[0, 0.12, 0.004]}>
          <ringGeometry args={[0.17, 0.2, 64]} />
          <meshStandardMaterial color={GOLD_DARK} metalness={0.7} roughness={0.35} />
        </mesh>
      </group>

      {/* Front pocket — hides the card's lower half. */}
      <mesh position={[0, -0.18, 0.02]}>
        <boxGeometry args={[BODY_W, BODY_H - 0.36, 0.04]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.32} envMapIntensity={1.2} />
      </mesh>

      {/* Hinged flap. Slight emissive so the opened underside never reads black. */}
      <group ref={flapRef} position={[0, BODY_H / 2, 0.02]}>
        <mesh geometry={flapGeo}>
          <meshStandardMaterial
            color={GOLD_LIGHT}
            metalness={0.85}
            roughness={0.28}
            side={THREE.DoubleSide}
            emissive={GOLD_DARK}
            emissiveIntensity={0.18}
            envMapIntensity={1.4}
          />
        </mesh>
        {/* Wax-seal disc at the flap tip (cylinder rotated to face the camera). */}
        <mesh position={[0, -BODY_H / 2 + 0.08, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.04, 32]} />
          <meshStandardMaterial color={'#8a1f2b'} metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
