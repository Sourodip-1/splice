import React from 'react';

/**
 * Grain / Noise SVG Filter overlay for tactile, editorial texture
 */
export function GrainNoiseOverlay({ opacity = 0.18 }: { opacity?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none mix-blend-overlay z-10"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * 1. Search Globe / Reticle Emblem (Lavender card - from Image 1)
 */
export function SearchGlobeEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`${className} drop-shadow-sm`}>
      {/* Outer Glow Halo */}
      <circle cx="32" cy="32" r="26" stroke="white" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      {/* Main Globe Sphere */}
      <circle cx="32" cy="32" r="20" stroke="white" strokeWidth="2.5" opacity="0.9" />
      <ellipse cx="32" cy="32" rx="9" ry="20" stroke="white" strokeWidth="1.8" opacity="0.8" />
      <line x1="12" y1="32" x2="52" y2="32" stroke="white" strokeWidth="1.8" opacity="0.8" />
      {/* Central Diamond Spark */}
      <polygon points="32,27 35,32 32,37 29,32" fill="white" />
    </svg>
  );
}

/**
 * 2. Sacred Lotus Blossom Emblem (Terracotta Saffron card - from Image 1)
 */
export function LotusBlossomEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`${className} drop-shadow-sm`}>
      {/* Outer Halo */}
      <circle cx="32" cy="32" r="26" stroke="white" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      {/* Outer Left Petal */}
      <path d="M32 44C20 43 12 36 10 27C17 26 25 32 32 44Z" fill="white" opacity="0.75" />
      {/* Outer Right Petal */}
      <path d="M32 44C44 43 52 36 54 27C47 26 39 32 32 44Z" fill="white" opacity="0.75" />
      {/* Inner Left Petal */}
      <path d="M32 44C24 40 18 32 17 23C24 25 29 32 32 44Z" fill="white" opacity="0.9" />
      {/* Inner Right Petal */}
      <path d="M32 44C40 40 46 32 47 23C40 25 35 32 32 44Z" fill="white" opacity="0.9" />
      {/* Center Main Crown Petal */}
      <path d="M32 15C36 23 37 34 32 44C27 34 28 23 32 15Z" fill="white" opacity="0.98" />
      {/* Central Seed Drop */}
      <circle cx="32" cy="48" r="2.5" fill="white" />
    </svg>
  );
}

/**
 * 3. Shield Isolate Emblem (Sage Jade Green card - from Image 1)
 */
export function ShieldIsolateEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`${className} drop-shadow-sm`}>
      {/* Outer Halo */}
      <circle cx="32" cy="32" r="26" stroke="white" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      {/* Kolam Shield Form */}
      <path
        d="M32 13C44 13 49 19 49 30C49 41 39 49 32 53C25 49 15 41 15 30C15 19 20 13 32 13Z"
        fill="white"
        opacity="0.92"
      />
      {/* Inner Inset Hairline */}
      <path
        d="M32 17C41 17 45 22 45 30C45 38 37 45 32 48C27 45 19 38 19 30C19 22 23 17 32 17Z"
        stroke="#2EB67D"
        strokeWidth="1.2"
        opacity="0.3"
      />
      {/* Central Verified Shield Check */}
      <path
        d="M26 31.5L30 35.5L38 27.5"
        stroke="#2EB67D"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 4. Four-Point Artisanal Sparkle (from Image 2)
 */
export function FourPointSparkle({ className = 'w-4 h-4 text-saffron' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={`${className} shrink-0`}>
      <path d="M10 0L11.8 6.8L18.6 8.6L11.8 10.4L10 17.2L8.2 10.4L1.4 8.6L8.2 6.8L10 0Z" />
    </svg>
  );
}

/**
 * 5. Kolam Arch Silhouette (Background for Image 2 large visual card)
 */
export function KolamArchBackdrop({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Layer 1: Base Arch */}
      <path
        d="M0 300V250C50 250 80 230 110 200C140 170 170 150 200 150C230 150 260 170 290 200C320 230 350 250 400 250V300H0Z"
        fill="white"
        fillOpacity="0.12"
      />
      {/* Layer 2: Mid Arch */}
      <path
        d="M30 300V270C70 270 100 245 130 220C160 195 180 180 200 180C220 180 240 195 270 220C300 245 330 270 370 270V300H30Z"
        fill="white"
        fillOpacity="0.18"
      />
      {/* Layer 3: Central Arch Crest */}
      <path
        d="M80 300V285C110 285 140 265 170 240C185 228 195 220 200 220C205 220 215 228 230 240C260 265 290 285 320 285V300H80Z"
        fill="white"
        fillOpacity="0.25"
      />
    </svg>
  );
}
