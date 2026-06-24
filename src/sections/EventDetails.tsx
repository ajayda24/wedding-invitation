/**
 * Section 2 — Event Details. (SCAFFOLD)
 * Placeholder scene: a slowly rotating wireframe icosahedron standing in for the
 * floating mosque dome. Overlay: three glassmorphism cards revealed on scroll.
 *
 * TODO(next pass): replace RotatingWire with the IcosahedronGeometry + custom
 * shader dome, and add the @react-spring/three pointer-lean / gyro tilt
 * (useDeviceTilt) so the dome leans toward the cursor / device orientation.
 */
import { useRef } from 'react';
import Section from './Section';
import BasicRig from '../three/BasicRig';
import RotatingWire from '../three/RotatingWire';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';
import { DEPTH } from '../config/depthMap';

function Scene() {
  return (
    <BasicRig>
      <RotatingWire shape="ico" color="#d4af37" scale={1.8} z={DEPTH.dome.z + 4} />
    </BasicRig>
  );
}

export default function EventDetails() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);
  const events = Object.values(content.events);

  return (
    <Section id="event-details" scene={<Scene />}>
      <div ref={ref} className="mx-auto max-w-5xl px-6">
        <h2
          data-reveal
          className="mb-12 text-center font-serif text-4xl sm:text-6xl text-gold-light text-glow-gold"
        >
          The Celebration
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {events.map((e) => (
            <div
              key={e.title}
              data-reveal
              className="glass rounded-2xl p-7 text-center"
            >
              <h3 className="font-serif text-2xl text-gold-light">{e.title}</h3>
              <p className="mt-3 text-sm text-[#f6efe0]/80">{e.date}</p>
              <p className="text-sm text-[#f6efe0]/80">{e.time}</p>
              <p className="mt-3 text-sm text-gold/80">{e.venue}</p>
              <p className="text-xs text-[#f6efe0]/60">{e.address}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
