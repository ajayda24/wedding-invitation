/**
 * Section 3 — Couple Story. (SCAFFOLD)
 * HTML overlay: alternating left/right story blocks that slide in from opposite
 * sides on scroll.
 *
 * TODO(next pass): three discrete star layers at different depths/speeds
 * (DEPTH.starNear/starMid/starFar) in the scroll-driven scene, plus the gold
 * "shimmer wave" micro-interaction as each paragraph enters the viewport.
 */
import { useEffect, useRef } from 'react';
import Section from './Section';
import { content } from '../data/content';
import {
  gsap,
  ScrollTrigger,
  EASE,
  DURATION,
  SCROLL,
  prefersReducedMotion,
} from '../config/gsap';

export default function CoupleStory() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = ref.current;
    if (!scope || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      scope.querySelectorAll<HTMLElement>('[data-story]').forEach((block) => {
        const side = block.dataset.story === 'left' ? -80 : 80;
        gsap.from(block, {
          x: side,
          opacity: 0,
          duration: DURATION.standard,
          ease: EASE.entrance,
          scrollTrigger: { trigger: block, ...SCROLL.reveal },
        });
      });
    }, scope);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <Section id="couple-story">
      <div ref={ref} className="mx-auto flex max-w-4xl flex-col gap-16 px-6">
        <h2 className="text-center font-serif text-4xl sm:text-6xl text-goldink text-glow-gold dark:text-gold-light">
          Our Story
        </h2>
        {content.story.map((block, i) => (
          <div
            key={i}
            data-story={block.side}
            className={`max-w-md ${block.side === 'right' ? 'self-end text-right' : 'self-start text-left'}`}
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-goldink dark:text-gold-light">
              {block.heading}
            </h3>
            <p className="mt-3 leading-relaxed text-ink-700 dark:text-[#f6efe0]/80">{block.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
