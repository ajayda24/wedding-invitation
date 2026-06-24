/**
 * MihrabArch — the signature hero centerpiece. An ornate golden Islamic arch
 * (a pointed mihrab) that frames the couple's names: a pointed-arch gold band
 * built from two circular arcs (a classic equilateral pointed arch), a
 * theme-aware niche backdrop, two slim engaged colonnettes inside the opening,
 * and an 8-point star finial at the apex. Built entirely from primitives
 * (Shape / Extrude) so it needs no external model.
 *
 * On load it scales + fades in (expo.out) and the finial pops with a springy
 * overshoot; a gentle float in useFrame keeps it alive. Static geometry + a
 * single group transform per frame — much lighter than the old envelope.
 */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap, EASE, DURATION, prefersReducedMotion } from '../config/gsap';
import type { Theme } from '../hooks/useTheme';

const GOLD = '#d4af37';
const GOLD_LIGHT = '#f3d98b';
const GOLD_DARK = '#a87f29';

// Arch geometry (world units, before the group `scale`).
const HALF_W = 1.0; // half the opening width
const T = 0.16; // frame band thickness
const HS = 1.1; // springline height (where the vertical sides meet the curve)
const DEPTH = 0.16; // extrude depth of the frame
// Pointed "drop" arch: each side is a circular arc of radius K·w centred at
// ±(K-1)·w on the springline; the two meet at a point. K=2 is the equilateral
// (tall) arch; K<2 flattens it. K=1.4 gives a graceful, not-too-tall mihrab.
const K = 1.4;
const archRise = (w: number) => Math.sqrt((K * w) ** 2 - ((K - 1) * w) ** 2);
const apexYAt = (w: number) => HS + archRise(w);

/**
 * Trace a pointed-arch outline onto `path`, inset inward by `d`. Works on any
 * THREE.Path (a THREE.Shape is a Path), so the same routine builds the outer
 * shape, the inner hole, and the niche silhouette.
 */
function traceArch(path: THREE.Path, d: number): void {
  const w = HALF_W - d;
  const R = K * w;
  const c = (K - 1) * w; // horizontal offset of each arc centre
  const phi = Math.atan2(archRise(w), c); // apex angle from a centre
  path.moveTo(-w, 0);
  path.lineTo(-w, HS);
  // Left side: arc centred at (+c, HS), from the left spring (180°) up to apex.
  path.absarc(c, HS, R, Math.PI, Math.PI - phi, true);
  // Right side: arc centred at (-c, HS), from apex down to the right spring (0°).
  path.absarc(-c, HS, R, phi, 0, true);
  path.lineTo(w, 0);
  path.lineTo(-w, 0); // close the base
}

/** Solid pointed-arch silhouette as a Shape (outer band edge / niche panel). */
function archShape(d: number): THREE.Shape {
  const s = new THREE.Shape();
  traceArch(s, d);
  return s;
}

type Props = {
  /** Overall scale (smaller on mobile). */
  scale?: number;
  /** World Y position. */
  posY?: number;
  /** Drives the niche backdrop tone + emissive. */
  theme?: Theme;
};

export default function MihrabArch({ scale = 1, posY = 0, theme = 'dark' }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const finialRef = useRef<THREE.Group>(null);
  const isDark = theme === 'dark';

  // Extruded gold band: outer arch shape with the inner arch as a hole.
  const frameGeo = useMemo(() => {
    const outer = archShape(0);
    const hole = new THREE.Path();
    traceArch(hole, T);
    outer.holes.push(hole);
    // Raw coords (base at y=0) so the frame lines up with the niche, columns and
    // finial; the inner group recentres the whole arch on the group origin.
    return new THREE.ExtrudeGeometry(outer, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.022,
      bevelSegments: 2,
      curveSegments: 64,
    });
  }, []);

  // Niche backdrop — the inner arch silhouette as a flat panel set behind.
  const nicheGeo = useMemo(() => new THREE.ShapeGeometry(archShape(T + 0.02), 64), []);

  // 8-point star finial (a 16-vertex star polygon → Extrude).
  const starGeo = useMemo(() => {
    const star = new THREE.Shape();
    const R = 0.17;
    const r = 0.07;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 === 0 ? R : r;
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad;
      if (i === 0) star.moveTo(x, y);
      else star.lineTo(x, y);
    }
    star.closePath();
    return new THREE.ExtrudeGeometry(star, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 1,
    });
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    const finial = finialRef.current;
    if (!group || !finial) return;

    if (prefersReducedMotion()) {
      group.scale.setScalar(scale);
      finial.scale.setScalar(1);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(group.scale, { x: scale * 0.92, y: scale * 0.92, z: scale * 0.92 });
      gsap.set(finial.scale, { x: 0, y: 0, z: 0 });

      const tl = gsap.timeline({ delay: 0.35 });
      tl.to(group.scale, {
        x: scale,
        y: scale,
        z: scale,
        duration: DURATION.cinematic,
        ease: EASE.reveal,
      });
      tl.to(
        finial.scale,
        { x: 1, y: 1, z: 1, duration: DURATION.standard, ease: EASE.spring },
        '-=0.45'
      );
    });

    return () => ctx.revert();
  }, [scale]);

  // Gentle continuous life: small bob + slow rotation oscillation.
  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.position.y = posY + Math.sin(t * 0.6) * 0.04;
    g.rotation.y = Math.sin(t * 0.3) * 0.04;
  });

  const apexY = apexYAt(HALF_W);
  const centerY = apexY / 2; // recenter the arch's midline on the group origin

  return (
    <group ref={groupRef} position={[0, posY, 0]} scale={scale}>
      <group position={[0, -centerY, 0]}>
        {/* Niche backdrop — theme-aware, set behind the frame so names read.
            Kept subtle (near-background in light) so the HTML text stays hero. */}
        <mesh geometry={nicheGeo} position={[0, 0, -0.14]}>
          <meshStandardMaterial
            color={isDark ? '#0a0e20' : '#fbf6ea'}
            roughness={0.9}
            metalness={0.04}
            emissive={isDark ? '#1d1636' : '#f3d98b'}
            emissiveIntensity={isDark ? 0.45 : 0.12}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* The gold arch band. */}
        <mesh geometry={frameGeo}>
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} envMapIntensity={1.4} />
        </mesh>

        {/* Springline imposts: short gold moldings where the vertical sides meet
            the curve, marking the spring of the arch (architectural accent). */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (HALF_W - T / 2), HS, 0.06]}>
            <boxGeometry args={[T + 0.14, 0.1, 0.14]} />
            <meshStandardMaterial color={GOLD_LIGHT} metalness={0.86} roughness={0.3} envMapIntensity={1.3} />
          </mesh>
        ))}
        {/* Base plinths grounding the arch at each foot. */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (HALF_W - T / 2), 0.05, 0.06]}>
            <boxGeometry args={[T + 0.16, 0.12, 0.16]} />
            <meshStandardMaterial color={GOLD_DARK} metalness={0.82} roughness={0.32} envMapIntensity={1.2} />
          </mesh>
        ))}

        {/* 8-point star finial at the apex. */}
        <group ref={finialRef} position={[0, apexY + 0.16, 0.06]}>
          <mesh geometry={starGeo}>
            <meshStandardMaterial
              color={GOLD_LIGHT}
              metalness={0.9}
              roughness={0.22}
              emissive={GOLD_DARK}
              emissiveIntensity={isDark ? 0.4 : 0.2}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
