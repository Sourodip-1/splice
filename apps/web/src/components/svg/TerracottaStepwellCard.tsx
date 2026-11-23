import React from 'react';

/**
 * TerracottaStepwellCardSvg — Architectural Baori Stepwell Card
 * Exact SVG geometry provided by user:
 * - Radial vignette: seashell #FFF5EE -> soft peach #F5CEB8 -> warm terracotta #DE9572
 * - Stepped baori terraces: step-back, step-mid, step-front
 * - Soft fractal noise grain filter
 * Center circle accents and bindu square emblem removed per instructions.
 */
export function TerracottaStepwellCardSvg(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 450"
      fill="none"
      role="img"
      aria-label="Terracotta Stepwell Card"
    >
      <defs>
        <clipPath id="clip-terracotta-baori">
          <rect x="0" y="0" width="600" height="450" rx="20" ry="20" />
        </clipPath>
        <radialGradient id="vig-terracotta-baori" cx="50%" cy="38%" r="74%" fx="50%" fy="34%">
          <stop offset="0%" stopColor="#FFF5EE" />
          <stop offset="55%" stopColor="#F5CEB8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#DE9572" />
        </radialGradient>
        <linearGradient id="step-back-baori" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#C2643D" stopOpacity="0.86" />
          <stop offset="60%" stopColor="#DE916E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F9DFD0" stopOpacity="0.10" />
        </linearGradient>
        <linearGradient id="step-mid-baori" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#B0522D" stopOpacity="0.88" />
          <stop offset="70%" stopColor="#E5A282" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFF5EE" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="step-front-baori" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#9A4221" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#F5CEB8" stopOpacity="0.08" />
        </linearGradient>
        <filter id="grain-terracotta-baori" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves={3} stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feComponentTransfer in="grayNoise" result="softNoise">
            <feFuncR type="linear" slope="1.6" intercept="-0.3" />
            <feFuncG type="linear" slope="1.6" intercept="-0.3" />
            <feFuncB type="linear" slope="1.6" intercept="-0.3" />
            <feFuncA type="linear" slope="0.12" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g clipPath="url(#clip-terracotta-baori)">
        <rect x="0" y="0" width="600" height="450" fill="#DE9572" />
        <rect x="0" y="0" width="600" height="450" fill="url(#vig-terracotta-baori)" />
        <path d="M-10 460 V252 H78 V288 H156 V324 H234 V356 H366 V324 H444 V288 H522 V252 H610 V460 Z" fill="url(#step-back-baori)" />
        <path d="M-10 460 V316 H102 V352 H192 V386 H262 V412 H338 V386 H408 V352 H498 V316 H610 V460 Z" fill="url(#step-mid-baori)" />
        <path d="M-10 460 V384 H134 V418 H248 V440 H352 V418 H466 V384 H610 V460 Z" fill="url(#step-front-baori)" />
        <rect x="0" y="0" width="600" height="450" filter="url(#grain-terracotta-baori)" />
      </g>
    </svg>
  );
}
