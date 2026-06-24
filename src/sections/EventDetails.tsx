/**
 * Section 2 — Event Details. (SCAFFOLD)
 * HTML overlay: three glassmorphism cards revealed on scroll.
 *
 * TODO(next pass): when the per-section 3D returns as one scroll-driven scene,
 * add the floating IcosahedronGeometry + custom-shader mosque dome here, with
 * @react-spring/three pointer-lean / gyro tilt (useDeviceTilt).
 */
import { useRef } from 'react';
import Section from './Section';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';

export default function EventDetails() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);
  const events = Object.values(content.events);

  return (
    <Section id="event-details">
      <div ref={ref} className="mx-auto max-w-5xl px-6">
        <h2
          data-reveal
          className="mb-12 text-center font-serif text-4xl sm:text-6xl text-goldink text-glow-gold dark:text-gold-light"
        >
          The Celebration
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {events.map((e) => (
            <div key={e.title} data-reveal className="glass rounded-2xl p-7 text-center">
              <h3 className="font-serif text-2xl text-goldink dark:text-gold-light">{e.title}</h3>
              <p className="mt-3 text-sm text-ink-700 dark:text-[#f6efe0]/80">{e.date}</p>
              <p className="text-sm text-ink-700 dark:text-[#f6efe0]/80">{e.time}</p>
              <p className="mt-3 text-sm text-goldink/90 dark:text-gold/80">{e.venue}</p>
              <p className="text-xs text-ink-700/70 dark:text-[#f6efe0]/60">{e.address}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
