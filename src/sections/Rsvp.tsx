/**
 * Section 6 — RSVP. (SCAFFOLD)
 * HTML overlay: a glass form (non-submitting stub).
 *
 * TODO(next pass): crescent moon mesh in the scroll-driven scene; GSAP gold
 * underline expanding left→right on field focus; real submit handler; R3F
 * points confetti burst on success (PARTICLE_COUNT.confetti).
 */
import { useRef, type FormEvent } from 'react';
import Section from './Section';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';

export default function Rsvp() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { y: 40 });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO(next pass): wire submission + success particle burst.
  };

  const fieldClass =
    'w-full border-0 border-b bg-transparent px-1 py-2 focus:outline-none ' +
    'border-goldink/30 text-ink-800 placeholder:text-ink-700/40 focus:border-goldink ' +
    'dark:border-gold/30 dark:text-[#f6efe0] dark:placeholder:text-[#f6efe0]/40 dark:focus:border-gold';

  return (
    <Section id="rsvp">
      <div ref={ref} className="mx-auto w-full max-w-xl px-6">
        <div data-reveal className="glass rounded-3xl p-8 sm:p-10">
          <h2 className="text-center font-serif text-4xl sm:text-5xl text-goldink text-glow-gold dark:text-gold-light">
            {content.rsvp.heading}
          </h2>
          <p className="mt-2 text-center text-sm tracking-[0.15em] text-goldink/70 dark:text-gold/70">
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
                  className={`resize-none ${fieldClass}`}
                />
              ) : (
                <input
                  key={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.label}
                  className={fieldClass}
                />
              )
            )}

            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {content.rsvp.attendanceOptions.map((opt) => (
                <button
                  key={opt}
                  type="submit"
                  className="rounded-full border px-6 py-2 text-sm tracking-wide transition-colors border-goldink/50 text-goldink hover:bg-goldink/10 dark:border-gold/50 dark:text-gold-light dark:hover:bg-gold/15"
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
