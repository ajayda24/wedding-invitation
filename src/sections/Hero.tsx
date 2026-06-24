/**
 * Section 1 — Hero (HTML overlay).
 * The 3D (unfolding golden envelope + gold dust) is rendered behind the page in
 * the persistent canvas (three/HeroWorld.tsx). Here we lay the invitation text
 * over it: Bismillah (Amiri) → names (Cormorant) → countdown.
 */
import { useEffect, useRef } from 'react';
import Section from './Section';
import CountdownTimer from '../components/CountdownTimer';
import { content } from '../data/content';
import { gsap, EASE, DURATION } from '../config/gsap';

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Overlay reveal — fades/rises in after the envelope begins to open.
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('[data-reveal]'), {
        y: 30,
        opacity: 0,
        duration: DURATION.standard,
        ease: EASE.entrance,
        stagger: 0.18,
        delay: 1.1,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Section id="hero">
      <div
        ref={overlayRef}
        className="pointer-events-none mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-end px-6 pb-[10vh] text-center"
      >
        <p
          data-reveal
          className="font-arabic text-2xl sm:text-4xl text-goldink text-glow-gold dark:text-gold-light"
          dir="rtl"
        >
          {content.bismillah}
        </p>
        <p
          data-reveal
          className="mt-3 text-xs sm:text-sm tracking-[0.3em] uppercase text-goldink/70 dark:text-gold/60"
        >
          {content.couple.invitePrefix}
        </p>

        <h1
          data-reveal
          className="mt-6 font-serif text-5xl sm:text-7xl md:text-8xl leading-tight text-ink-800 dark:text-[#f6efe0]"
        >
          {content.couple.bride}
          <span className="mx-3 align-middle text-3xl sm:text-5xl text-goldink dark:text-gold">
            &amp;
          </span>
          {content.couple.groom}
        </h1>

        <p
          data-reveal
          className="mt-4 text-sm sm:text-base tracking-[0.2em] text-ink-700 dark:text-gold/80"
        >
          {content.weddingDateLabel}
        </p>

        <div data-reveal className="mt-10">
          <CountdownTimer date={content.weddingDate} />
        </div>

        <span
          data-reveal
          className="mt-14 animate-pulse text-[11px] uppercase tracking-[0.35em] text-goldink/60 dark:text-gold/50"
        >
          Scroll to begin
        </span>
      </div>
    </Section>
  );
}
