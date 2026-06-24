/**
 * Section — the shared shell every section is built from.
 *
 * Now an HTML-only shell: the 3D lives in the single persistent canvas
 * (SceneCanvas → HeroWorld) behind the page, so sections just lay out their
 * Tailwind overlay over that shared backdrop. (Per-section 3D returns later as
 * one scroll-driven scene.)
 */
import { forwardRef, type ReactNode } from 'react';

type SectionProps = {
  id: string;
  children?: ReactNode;
  className?: string;
};

const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { id, children, className = '' },
  ref
) {
  return (
    <section id={id} ref={ref} className={`section ${className}`}>
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
});

export default Section;
