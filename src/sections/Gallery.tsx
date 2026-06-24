/**
 * Section 4 — Gallery. (SCAFFOLD)
 * HTML overlay only for now (empty frames hint at the carousel).
 *
 * TODO(next pass): in the scroll-driven scene, map supplied photos as textured
 * PlaneGeometry in a curved arc, add useGesture drag-to-rotate with a
 * SPRING.snap snap-to-nearest, and GSAP-scale the selected plane to fill screen.
 */
import { useRef } from 'react';
import Section from './Section';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);

  return (
    <Section id="gallery">
      <div ref={ref} className="mx-auto max-w-4xl px-6 text-center">
        <h2
          data-reveal
          className="font-serif text-4xl sm:text-6xl text-goldink text-glow-gold dark:text-gold-light"
        >
          Moments
        </h2>
        <p
          data-reveal
          className="mt-4 text-sm tracking-[0.2em] text-goldink/70 dark:text-gold/60"
        >
          Photos coming soon
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-4">
          {content.gallery.map((photo, i) => (
            <div
              key={i}
              className="glass flex h-44 w-32 items-center justify-center rounded-xl"
            >
              <span className="text-xs uppercase tracking-widest text-goldink/50 dark:text-gold/40">
                {photo.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
