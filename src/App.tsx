/**
 * App — assembles the scroll system, the persistent canvas, and the six
 * sections.
 *
 * Scrolling: ScrollSmoother (inertial) is used on DESKTOP only. On touch
 * devices it hijacks/normalises native scrolling and feels laggy, so phones use
 * plain native scrolling and we forward window scroll into the scroll store so
 * the 3D (canvas fade + camera pull-back) still reacts. ScrollTrigger works
 * with either path.
 */
import { useEffect, useRef } from 'react';
import { Leva } from 'leva';
import { registerGsap, gsap, ScrollSmoother, ScrollTrigger } from './config/gsap';
import { isCoarsePointer } from './config/device';
import { setScrollProgress } from './hooks/useScrollProgress';
import SceneCanvas from './three/SceneCanvas';
import ThemeToggle from './components/ThemeToggle';
import Hero from './sections/Hero';
import EventDetails from './sections/EventDetails';
import CoupleStory from './sections/CoupleStory';
import Gallery from './sections/Gallery';
import Location from './sections/Location';
import Rsvp from './sections/Rsvp';

registerGsap();

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const touch = isCoarsePointer();

    // --- Touch / mobile: native scrolling, no smoother. ---
    if (touch) {
      let ticking = false;
      const update = () => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        setScrollProgress(max > 0 ? y / max : 0, y);
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', update);
      };
    }

    // --- Desktop: GSAP ScrollSmoother for inertial wheel scrolling. ---
    document.documentElement.classList.add('smooth-scroll');
    const ctx = gsap.context(() => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current!,
        content: contentRef.current!,
        smooth: 1.2,
        effects: true,
        onUpdate: (self) => setScrollProgress(self.progress, self.scrollTop()),
      });
      return () => smoother.kill();
    });

    return () => {
      ctx.revert();
      document.documentElement.classList.remove('smooth-scroll');
    };
  }, []);

  // Recompute ScrollTrigger positions after fonts/images settle.
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <>
      {/* Dev-only Leva controls; excluded from the prod UI. */}
      <Leva hidden={!import.meta.env.DEV} collapsed />

      {/* Light/dark toggle (fixed, above the canvas). */}
      <ThemeToggle />

      {/* Fixed behind everything: the single R3F canvas. */}
      <SceneCanvas />

      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <Hero />
          <EventDetails />
          <CoupleStory />
          <Gallery />
          <Location />
          <Rsvp />
        </div>
      </div>
    </>
  );
}
