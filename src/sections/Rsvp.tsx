/**
 * Section 6 — RSVP. (SCAFFOLD)
 * Placeholder scene: a slowly rotating wireframe torus standing in for the
 * crescent moon backdrop. Overlay: a dark glass form (non-submitting stub).
 *
 * TODO(next pass): bespoke crescent moon mesh; GSAP gold underline expanding
 * left→right on field focus; real submit handler; R3F points confetti burst on
 * success (PARTICLE_COUNT.confetti).
 */
import { useRef, type FormEvent } from 'react';
import Section from './Section';
import BasicRig from '../three/BasicRig';
import RotatingWire from '../three/RotatingWire';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';
import { DEPTH } from '../config/depthMap';

function Scene() {
  return (
    <BasicRig>
      <RotatingWire shape="torus" color="#f3d98b" scale={1.4} z={DEPTH.crescent.z + 8} />
    </BasicRig>
  );
}

export default function Rsvp() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { y: 40 });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO(next pass): wire submission + success particle burst.
  };

  return (
    <Section id="rsvp" scene={<Scene />}>
      <div ref={ref} className="mx-auto w-full max-w-xl px-6">
        <div data-reveal className="glass rounded-3xl p-8 sm:p-10">
          <h2 className="text-center font-serif text-4xl sm:text-5xl text-gold-light text-glow-gold">
            {content.rsvp.heading}
          </h2>
          <p className="mt-2 text-center text-sm tracking-[0.15em] text-gold/70">
            {content.rsvp.subheading}
          </p>

          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
            {content.rsvp.fields.map((f) =>
              f.type === 'textarea' ? (
                <textarea
                  key={f.name}
                  name={f.name}
                  placeholder={f.label}
                  rows={3}
                  className="w-full resize-none border-0 border-b border-gold/30 bg-transparent px-1 py-2 text-[#f6efe0] placeholder:text-[#f6efe0]/40 focus:border-gold focus:outline-none"
                />
              ) : (
                <input
                  key={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.label}
                  className="w-full border-0 border-b border-gold/30 bg-transparent px-1 py-2 text-[#f6efe0] placeholder:text-[#f6efe0]/40 focus:border-gold focus:outline-none"
                />
              )
            )}

            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {content.rsvp.attendanceOptions.map((opt) => (
                <button
                  key={opt}
                  type="submit"
                  className="rounded-full border border-gold/50 px-6 py-2 text-sm tracking-wide text-gold-light transition-colors hover:bg-gold/15"
                >
                  {opt}
                </button>
              ))}
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
