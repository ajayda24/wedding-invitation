/**
 * App — assembles the smooth-scroll wrapper, the persistent canvas, and the six
 * sections. ScrollSmoother owns inertial scrolling; we forward its progress into
 * the scroll store so 3D scenes can react. Observer normalises wheel/touch.
 */
import { useEffect, useRef } from 'react';
import { Leva } from 'leva';
import {
  registerGsap,
  gsap,
  ScrollSmoother,
  ScrollTrigger,
  Observer,
  OBSERVER,
} from './config/gsap';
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
    const ctx = gsap.context(() => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current!,
        content: contentRef.current!,
        smooth: 1.2,
        effects: true,
        normalizeScroll: true, // unify mobile address-bar / touch scrolling
        onUpdate: (self) => setScrollProgress(self.progress, self.scrollTop()),
      });

      // Observer: make wheel + touch-swipe + pointer-drag feed identical deltas.
      // (Kept passive here — sections opt in to gesture handlers as needed.)
      Observer.create({
        target: window,
        ...OBSERVER,
      });

      return () => smoother.kill();
    });

    return () => ctx.revert();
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
