import React from 'react';

export type DuoToneVariant = 'violet-cyan' | 'terracotta-amber' | 'emerald-teal' | 'indigo-sky';

interface NoisyDuoToneProps {
  variant: DuoToneVariant;
  className?: string;
  children?: React.ReactNode;
  idSuffix?: string;
}

export function NoisyDuoToneBg({
  variant,
  className = 'w-full h-full',
  children,
  idSuffix = '1',
}: NoisyDuoToneProps) {
  const filterId = `grain-filter-${variant}-${idSuffix}`;
  const gradA = `grad-a-${variant}-${idSuffix}`;
  const gradB = `grad-b-${variant}-${idSuffix}`;

  // Palette definitions for light & dark modes with vibrant contrasting duotones
  const palettes = {
    'violet-cyan': {
      // Light: Luminous Periwinkle / Violet to Vibrant Cyan
      lightA: '#7C3AED',
      lightB: '#0284C7',
      lightBg: '#E9E5FF',
      // Dark: Deep Obsidian Violet to Electric Radiant Cyan
      darkA: '#8B5CF6',
      darkB: '#38BDF8',
      darkBg: '#0F0C24',
    },
    'terracotta-amber': {
      // Light: Warm Saffron Terracotta to Fiery Coral Rose
      lightA: '#EA580C',
      lightB: '#E11D48',
      lightBg: '#FFEDE5',
      // Dark: Fiery Sunset Terracotta to Luminous Golden Saffron
      darkA: '#FB923C',
      darkB: '#F43F5E',
      darkBg: '#210B05',
    },
    'emerald-teal': {
      // Light: Fresh Jade Emerald to Radiant Aqua
      lightA: '#059669',
      lightB: '#0284C7',
      lightBg: '#E6FAF0',
      // Dark: Bioluminescent Emerald to Electric Cyan
      darkA: '#10B981',
      darkB: '#06B6D4',
      darkBg: '#051E17',
    },
    'indigo-sky': {
      // Light: Dreamy Periwinkle to Sky Blue
      lightA: '#6366F1',
      lightB: '#0EA5E9',
      lightBg: '#E8F1FF',
      // Dark: Deep Indigo to Luminous Cerulean
      darkA: '#4F46E5',
      darkB: '#38BDF8',
      darkBg: '#0A1128',
    },
  }[variant];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* SVG Duotone Gradient Mesh with embedded genuine SVG Fractal Grain Noise */}
      <svg
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 600 400"
      >
        <defs>
          {/* Authentic High-Frequency SVG Noise Filter */}
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 0.5 0"
              result="coloredNoise"
            />
            <feComposite in="SourceGraphic" in2="coloredNoise" operator="in" />
          </filter>

          {/* Light Mode Radial Orb 1 */}
          <radialGradient id={`${gradA}-light`} cx="25%" cy="30%" r="70%">
            <stop offset="0%" stopColor={palettes.lightA} stopOpacity="0.45" />
            <stop offset="60%" stopColor={palettes.lightA} stopOpacity="0.1" />
            <stop offset="100%" stopColor={palettes.lightA} stopOpacity="0" />
          </radialGradient>

          {/* Light Mode Radial Orb 2 (Contrasting Duotone) */}
          <radialGradient id={`${gradB}-light`} cx="78%" cy="70%" r="65%">
            <stop offset="0%" stopColor={palettes.lightB} stopOpacity="0.4" />
            <stop offset="60%" stopColor={palettes.lightB} stopOpacity="0.1" />
            <stop offset="100%" stopColor={palettes.lightB} stopOpacity="0" />
          </radialGradient>

          {/* Dark Mode Radial Orb 1 */}
          <radialGradient id={`${gradA}-dark`} cx="25%" cy="30%" r="75%">
            <stop offset="0%" stopColor={palettes.darkA} stopOpacity="0.65" />
            <stop offset="55%" stopColor={palettes.darkA} stopOpacity="0.2" />
            <stop offset="100%" stopColor={palettes.darkA} stopOpacity="0" />
          </radialGradient>

          {/* Dark Mode Radial Orb 2 (Contrasting Duotone) */}
          <radialGradient id={`${gradB}-dark`} cx="80%" cy="75%" r="70%">
            <stop offset="0%" stopColor={palettes.darkB} stopOpacity="0.55" />
            <stop offset="55%" stopColor={palettes.darkB} stopOpacity="0.15" />
            <stop offset="100%" stopColor={palettes.darkB} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* --- LIGHT MODE RENDERING --- */}
        <g className="dark:hidden">
          {/* Base solid tone */}
          <rect width="100%" height="100%" fill={palettes.lightBg} />
          {/* Duotone Orb A */}
          <rect width="100%" height="100%" fill={`url(#${gradA}-light)`} />
          {/* Duotone Orb B */}
          <rect width="100%" height="100%" fill={`url(#${gradB}-light)`} />
          {/* Noise layer with overlay blend */}
          <rect
            width="100%"
            height="100%"
            fill="black"
            filter={`url(#${filterId})`}
            opacity="0.32"
            style={{ mixBlendMode: 'overlay' }}
          />
        </g>

        {/* --- DARK MODE RENDERING --- */}
        <g className="hidden dark:block">
          {/* Base deep dark obsidian tone */}
          <rect width="100%" height="100%" fill={palettes.darkBg} />
          {/* Duotone Orb A (Luminous primary) */}
          <rect width="100%" height="100%" fill={`url(#${gradA}-dark)`} />
          {/* Duotone Orb B (Luminous contrasting secondary) */}
          <rect width="100%" height="100%" fill={`url(#${gradB}-dark)`} />
          {/* Noise layer with color-dodge/overlay blend for luminous grain */}
          <rect
            width="100%"
            height="100%"
            fill="white"
            filter={`url(#${filterId})`}
            opacity="0.28"
            style={{ mixBlendMode: 'overlay' }}
          />
        </g>
      </svg>

      {/* Embedded foreground content (Emblems, SVG icons, text, etc.) */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}

