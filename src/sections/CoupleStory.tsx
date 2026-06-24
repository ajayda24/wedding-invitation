/**
 * Section 3 — Couple Story. (SCAFFOLD)
 * Placeholder scene: two reused GoldParticles clouds at different depths hint at
 * the parallax starfield. Overlay: alternating left/right story blocks that
 * slide in from opposite sides on scroll.
 *
 * TODO(next pass): three discrete star layers driven at different speeds by
 * ScrollTrigger (DEPTH.starNear/starMid/starFar), plus the gold "shimmer wave"
 * micro-interaction triggered as each paragraph enters the viewport.
 */
import { useEffect, useRef } from 'react';
import Section from './Section';
import BasicRig from '../three/BasicRig';
import GoldParticles from '../three/GoldParticles';
import { content } from '../data/content';
import {
  gsap,
  ScrollTrigger,
  EASE,
  DURATION,
  SCROLL,
  prefersReducedMotion,
} from '../config/gsap';

function Scene() {
  return (
    <BasicRig>
      {/* Stand-in for the multi-depth starfield (reuses the particle cloud). */}
      <GoldParticles count={500} radius={14} color="#9fb4ff" size={0.03} />
      <GoldParticles count={300} radius={9} color="#f3d98b" size={0.04} />
    </BasicRig>
  );
}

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
    <Section id="couple-story" scene={<Scene />}>
      <div ref={ref} className="mx-auto flex max-w-4xl flex-col gap-16 px-6">
        <h2 className="text-center font-serif text-4xl sm:text-6xl text-gold-light text-glow-gold">
          Our Story
        </h2>
        {content.story.map((block, i) => (
          <div
            key={i}
            data-story={block.side}
            className={`max-w-md ${block.side === 'right' ? 'self-end text-right' : 'self-start text-left'}`}
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-gold-light">
              {block.heading}
            </h3>
            <p className="mt-3 text-[#f6efe0]/80 leading-relaxed">{block.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
