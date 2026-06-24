/**
 * Section 5 — Location. Pure HTML (no R3F scene). A dark glassmorphism card
 * holds the Google Maps embed. Card slides up on scroll entry.
 *
 * TODO(next pass): draw the gold border with an SVG stroke-dashoffset animation
 * on entry (currently a static gold ring via the .glass border).
 */
import { useRef } from 'react';
import Section from './Section';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { content } from '../data/content';

export default function Location() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { y: 60 });

  return (
    <Section id="location">
      <div ref={ref} className="mx-auto w-full max-w-3xl px-6">
        <h2
          data-reveal
          className="mb-8 text-center font-serif text-4xl sm:text-6xl text-goldink text-glow-gold dark:text-gold-light"
        >
          Find Us
        </h2>
        <div data-reveal className="glass overflow-hidden rounded-3xl p-3">
          <div className="mb-3 px-3 pt-2 text-center">
            <p className="font-serif text-2xl text-goldink dark:text-gold-light">
              {content.location.label}
            </p>
            <p className="text-sm text-ink-700 dark:text-[#f6efe0]/70">{content.location.address}</p>
          </div>
          <iframe
            title="Venue location"
            src={content.location.mapEmbedUrl}
            className="h-72 w-full rounded-2xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
}
