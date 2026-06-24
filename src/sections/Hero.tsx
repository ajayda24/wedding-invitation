/**
 * Section 1 — Hero.
 * 3D: sealed golden envelope that unfolds on load, wrapped in slowly drifting
 *     gold dust, lit by a procedural (network-free) environment.
 * Scroll: a ScrollTrigger pulls the camera back across the hero's scroll range
 *     so the envelope recedes into the night sky (range from the depth map).
 * Overlay: Bismillah (Amiri) → names (Cormorant) → countdown.
 */
import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Lightformer } from '@react-three/drei';
import Section from './Section';
import Envelope from '../three/Envelope';
import GoldParticles from '../three/GoldParticles';
import CountdownTimer from '../components/CountdownTimer';
import { content } from '../data/content';
import { CAMERA } from '../config/depthMap';
import { gsap, ScrollTrigger, EASE, DURATION } from '../config/gsap';

/** Drives camera.z back over the hero's scroll range (ScrollTrigger, scrubbed). */
function HeroCameraRig() {
  const camera = useThree((s) => s.camera);

  useEffect(() => {
    const { from, to } = CAMERA.heroPullback;
    // Defer one frame so ScrollSmoother (created in App's effect) is live first.
    let st: ScrollTrigger | undefined;
    const raf = requestAnimationFrame(() => {
      st = ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          camera.position.z = gsap.utils.interpolate(from, to, self.progress);
        },
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      st?.kill();
    };
  }, [camera]);

  return null;
}

function HeroScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, CAMERA.start]} fov={CAMERA.fov} />
      <HeroCameraRig />

      {/* Lighting + a procedural env map (built from lightformers, no network). */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fff4d6" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#d4af37" distance={20} />
      <Environment resolution={256}>
        <Lightformer intensity={2} position={[0, 3, 4]} scale={[6, 3, 1]} color="#f3d98b" />
        <Lightformer intensity={1} position={[-4, 0, 2]} scale={[3, 6, 1]} color="#7a6cff" />
        <Lightformer intensity={1} position={[4, -1, 2]} scale={[3, 6, 1]} color="#ffd27a" />
      </Environment>

      <GoldParticles />
      <Envelope />
    </>
  );
}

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
    <Section id="hero" scene={<HeroScene />}>
      <div
        ref={overlayRef}
        className="pointer-events-none mx-auto flex max-w-3xl flex-col items-center px-6 text-center"
      >
        <p
          data-reveal
          className="font-arabic text-2xl sm:text-4xl text-gold-light text-glow-gold"
          dir="rtl"
        >
          {content.bismillah}
        </p>
        <p data-reveal className="mt-3 text-xs sm:text-sm tracking-[0.3em] uppercase text-gold/60">
          {content.couple.invitePrefix}
        </p>

        <h1
          data-reveal
          className="mt-6 font-serif text-5xl sm:text-7xl md:text-8xl text-[#f6efe0] leading-tight"
        >
          {content.couple.bride}
          <span className="mx-3 text-gold align-middle text-3xl sm:text-5xl">&amp;</span>
          {content.couple.groom}
        </h1>

        <p data-reveal className="mt-4 text-sm sm:text-base tracking-[0.2em] text-gold/80">
          {content.weddingDateLabel}
        </p>

        <div data-reveal className="mt-10">
          <CountdownTimer date={content.weddingDate} />
        </div>

        <span
          data-reveal
          className="mt-14 text-[11px] uppercase tracking-[0.35em] text-gold/50 animate-pulse"
        >
          Scroll to begin
        </span>
      </div>
    </Section>
  );
}
