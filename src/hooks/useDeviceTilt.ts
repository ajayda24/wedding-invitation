/**
 * useDeviceTilt — the "lean toward the input" signal (Mobile-First Rule 3).
 *
 * Desktop  → normalised pointer position relative to viewport centre.
 * Mobile   → DeviceOrientationEvent gyroscope (gamma = left/right, beta = front/back),
 *            after the iOS permission gate is satisfied on first user tap.
 *
 * Returns a stable ref holding { x, y } in roughly [-1, 1]. We use a ref (not
 * state) so 3D scenes can read it every frame without triggering React renders;
 * feed it into a @react-spring/three spring for the physical lean feel.
 */
import { useEffect, useRef } from 'react';
import { tiltMode, requestGyroPermission } from '../config/device';

export type Tilt = { x: number; y: number };

export function useDeviceTilt(): React.MutableRefObject<Tilt> {
  const tilt = useRef<Tilt>({ x: 0, y: 0 });

  useEffect(() => {
    const mode = tiltMode();

    if (mode === 'pointer') {
      const onMove = (e: PointerEvent) => {
        tilt.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        tilt.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener('pointermove', onMove);
      return () => window.removeEventListener('pointermove', onMove);
    }

    // --- Gyroscope path (mobile) ---
    let active = true;
    const onOrient = (e: DeviceOrientationEvent) => {
      // gamma: [-90,90] left/right, beta: [-180,180] front/back. Clamp to a
      // comfortable +-30deg range, then normalise to [-1, 1].
      const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));
      tilt.current.x = clamp(e.gamma ?? 0, 30) / 30;
      tilt.current.y = clamp((e.beta ?? 0) - 45, 30) / 30;
    };

    // iOS needs a user gesture before permission can be requested.
    const enable = async () => {
      const granted = await requestGyroPermission();
      if (granted && active) {
        window.addEventListener('deviceorientation', onOrient);
      }
      window.removeEventListener('pointerdown', enable);
    };
    window.addEventListener('pointerdown', enable, { once: true });

    return () => {
      active = false;
      window.removeEventListener('deviceorientation', onOrient);
      window.removeEventListener('pointerdown', enable);
    };
  }, []);

  return tilt;
}
