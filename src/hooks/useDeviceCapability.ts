import { useMemo } from 'react';
import { useReducedMotion } from './useReducedMotion';

export type DeviceTier = 'high' | 'low';

/**
 * Classifies the device as `'high'` or `'low'` capability for adaptive
 * rendering of heavy decorative layers (e.g. Christmas hero overlay).
 *
 * - `prefers-reduced-motion: reduce` forces `'low'` regardless of hardware.
 * - Otherwise checks `navigator.hardwareConcurrency` and `navigator.deviceMemory`.
 * - Falls back to `'low'` on narrow viewports or when APIs are unavailable.
 */
export function useDeviceCapability(): DeviceTier {
  const reducedMotion = useReducedMotion();

  return useMemo(() => {
    if (reducedMotion) return 'low';
    if (typeof window === 'undefined') return 'low';

    const cores = navigator.hardwareConcurrency ?? 0;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 0;

    if (cores >= 4 && memory >= 4) return 'high';
    if (cores >= 4 && memory === 0 && window.innerWidth >= 768) return 'high';

    return 'low';
  }, [reducedMotion]);
}
