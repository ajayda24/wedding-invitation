/**
 * Reactive mobile detection (Mobile-First Rules). Re-evaluates on resize so the
 * UI layer can branch on phone vs desktop. The 3D layer prefers the imperative
 * helpers in config/device.ts to avoid re-renders mid-frame.
 */
import { useEffect, useState } from 'react';
import { MOBILE_BREAKPOINT } from '../config/device';

export function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT
  );

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return mobile;
}
