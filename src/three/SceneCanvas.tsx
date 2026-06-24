/**
 * SceneCanvas — the ONE persistent WebGL context for the whole site.
 *
 * Instead of a <Canvas> per section (many GL contexts → jank), we mount a
 * single fixed, full-viewport canvas and use drei's <View> to portal each
 * section's scene into the screen region tracked by that section's DOM box.
 * Each <Section> renders a <View> (see Section.tsx); here we just composite
 * them with <View.Port/> and apply the Mobile-First dpr cap.
 */
import { Canvas } from '@react-three/fiber';
import { View, Preload } from '@react-three/drei';
import { dprRange } from '../config/device';
import { CAMERA } from '../config/depthMap';

export default function SceneCanvas() {
  return (
    <Canvas
      className="scene-canvas"
      dpr={dprRange()}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      camera={{ position: [0, 0, CAMERA.start], fov: CAMERA.fov }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      {/* Each Section's <View> renders here, scissored to its tracked box. */}
      <View.Port />
      <Preload all />
    </Canvas>
  );
}
