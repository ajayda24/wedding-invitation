/**
 * Section — the shared shell every section is built from.
 *
 * It renders a full-height DOM block that:
 *   • hosts a drei <View> (the section's 3D scene, portalled into SceneCanvas
 *     and scissored to this block's on-screen rect), and
 *   • lays an HTML overlay on top (Tailwind UI layer — text, cards, forms).
 *
 * This is what lets "a 3D world contains the invitation": the 3D and the HTML
 * share the exact same scroll box.
 */
import { forwardRef, type ReactNode } from 'react';
import { View } from '@react-three/drei';

type SectionProps = {
  id: string;
  /** 3D scene for this section (rendered inside the portalled <View>). */
  scene?: ReactNode;
  /** HTML overlay (Tailwind). */
  children?: ReactNode;
  className?: string;
};

const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { id, scene, children, className = '' },
  ref
) {
  return (
    <section id={id} ref={ref} className={`section ${className}`}>
      {/* 3D layer — drei View tracks this element's box via getBoundingClientRect. */}
      {scene && (
        <View className="section-view" index={1}>
          {scene}
        </View>
      )}

      {/* HTML overlay layer. */}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
});

export default Section;
