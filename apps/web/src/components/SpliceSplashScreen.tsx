'use client';

import { useEffect } from 'react';

interface SpliceSplashScreenProps {
  displayDuration?: number;
  fadeDuration?: number;
  onComplete?: () => void;
}

/**
 * Non-blocking splash stub — immediately resolves so pages render instantly.
 */
export function SpliceSplashScreen({ onComplete }: SpliceSplashScreenProps) {
  useEffect(() => {
    onComplete?.();
  }, [onComplete]);

  return null;
}

export default SpliceSplashScreen;
