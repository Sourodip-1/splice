'use client';

import React, { useState, useEffect } from 'react';
import { SpliceSplashSvg } from '@/components/svg/SpliceSplashSvg';

interface SpliceSplashScreenProps {
  /** Total display time before fade-out begins (in milliseconds). Default: 1850ms */
  displayDuration?: number;
  /** Transition duration for the fade-out (in milliseconds). Default: 550ms */
  fadeDuration?: number;
  /** Callback fired after the splash has completely finished and unmounted */
  onComplete?: () => void;
}

/**
 * SpliceSplashScreen
 * Displays the animated Splice mark, hairline divider, wordmark, and mono sub-label
 * from apps/web/public/splice-splash.svg with a cinematic paper background and smooth dissolution.
 *
 * Theme-Adaptive: Fully adapts background, grain overlay, and ink color between Light (Ivory) and Dark (Charcoal/Black).
 */
export function SpliceSplashScreen({
  displayDuration = 1850,
  fadeDuration = 550,
  onComplete,
}: SpliceSplashScreenProps) {
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Timer to begin smooth fade out once splash entrance animation completes (~1.55s)
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, displayDuration);

    // Timer to fully unmount component and call onComplete
    const unmountTimer = setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, displayDuration + fadeDuration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [displayDuration, fadeDuration, onComplete]);

  // Handle immediate skip on click or keypress
  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, 200);
  };

  if (isDone) {
    return null;
  }

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#FAF9F6] dark:bg-[#0A0A0A] text-[#111111] dark:text-[#FAFAFA] select-none cursor-pointer transition-opacity ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${fadeDuration}ms` }}
      aria-label="Splice Splash Screen"
      role="dialog"
      aria-modal="true"
    >
      {/* Subtle paper film grain overlay (adapts to light and dark modes) */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20 mix-blend-multiply dark:mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='splashNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23splashNoise)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Center Animated Splash SVG */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        <SpliceSplashSvg className="w-[300px] sm:w-[380px] md:w-[440px] h-auto max-w-[90vw]" />

        {/* Subtle skip hint */}
        <span className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-achromatic-muted/40 hover:text-achromatic-muted transition">
          Click anywhere to skip
        </span>
      </div>
    </div>
  );
}

export default SpliceSplashScreen;
