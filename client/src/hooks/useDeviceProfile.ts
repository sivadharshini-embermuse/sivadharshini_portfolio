import { useEffect, useState } from 'react';

export interface DeviceProfile {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  isCoarsePointer: boolean;
}

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        prefersReducedMotion: false,
        supportsWebGL: true,
        isCoarsePointer: false,
      };
    }
    return {
      isMobile: window.innerWidth < 768,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      supportsWebGL: checkWebGL(),
      isCoarsePointer: window.matchMedia('(pointer: coarse)').matches,
    };
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    const update = () => {
      setProfile((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
        prefersReducedMotion: reducedQuery.matches,
        isCoarsePointer: coarseQuery.matches,
      }));
    };

    window.addEventListener('resize', update);
    reducedQuery.addEventListener('change', update);
    coarseQuery.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      reducedQuery.removeEventListener('change', update);
      coarseQuery.removeEventListener('change', update);
    };
  }, []);

  return profile;
}
