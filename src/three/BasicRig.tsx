/**
 * BasicRig — a minimal camera + lighting setup reused by the placeholder
 * section scenes so each <View> renders correctly without repeating boilerplate.
 * The fully-built sections (next pass) will swap in their own bespoke rigs.
 */
import { type ReactNode } from 'react';
import { PerspectiveCamera } from '@react-three/drei';
import { CAMERA } from '../config/depthMap';

export default function BasicRig({ children }: { children?: ReactNode }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={CAMERA.fov} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#fff4d6" />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#d4af37" distance={18} />
      {children}
    </>
  );
}
