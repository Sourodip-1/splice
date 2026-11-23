import React from 'react';

/**
 * RoyalIndigoCard — search() In-Sandbox Filter
 * Blue-violet royal indigo radial & linear gradient with 12-axis petal watermark,
 * 50% contrast-boosted soft grain, and sacred geometric dual-square 8-point bindu emblem.
 */
export function RoyalIndigoCard(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="640" height="260" viewBox="0 0 640 260" fill="none">
      <defs>
        <clipPath id="clip-royal-indigo">
          <rect x="0" y="0" width="640" height="260" rx="20" ry="20" />
        </clipPath>
        <linearGradient id="bg-grad-royal-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7B88E8" />
          <stop offset="50%" stopColor="#9EA8F5" />
          <stop offset="100%" stopColor="#C5CCFA" />
        </linearGradient>
        <radialGradient id="tl-grad-royal-indigo" cx="10%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#7682E6" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7682E6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tr-grad-royal-indigo" cx="90%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#99A2F2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#99A2F2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bot-grad-royal-indigo" cx="50%" cy="108%" r="68%">
          <stop offset="0%" stopColor="#8C97EC" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#8C97EC" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="center-grad-royal-indigo" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#E8ECFF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#E8ECFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#E8ECFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="emblem-grad-royal-indigo" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.54" />
        </radialGradient>
        <filter id="grain-royal-indigo" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feComponentTransfer in="grayNoise" result="softNoise">
            <feFuncR type="linear" slope="1.6" intercept="-0.3" />
            <feFuncG type="linear" slope="1.6" intercept="-0.3" />
            <feFuncB type="linear" slope="1.6" intercept="-0.3" />
            <feFuncA type="linear" slope="0.132" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g clipPath="url(#clip-royal-indigo)">
        <rect x="0" y="0" width="640" height="260" fill="url(#bg-grad-royal-indigo)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tl-grad-royal-indigo)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tr-grad-royal-indigo)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#bot-grad-royal-indigo)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#center-grad-royal-indigo)" />
        <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2.2" fill="none">
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(0 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(30 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(60 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(90 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(120 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(150 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(180 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(210 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(240 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(270 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(300 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(330 320 130)" />
          <circle cx="320" cy="130" r="84" strokeOpacity="0.16" />
          <circle cx="320" cy="130" r="176" strokeOpacity="0.14" />
        </g>
        <rect x="0" y="0" width="640" height="260" filter="url(#grain-royal-indigo)" />
        <g transform="translate(320, 130)">
          <circle cx="0" cy="0" r="46" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="6 8" />
          <rect x="-29" y="-29" width="58" height="58" rx="6" fill="url(#emblem-grad-royal-indigo)" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="3.2" />
          <rect x="-29" y="-29" width="58" height="58" rx="6" transform="rotate(45)" fill="url(#emblem-grad-royal-indigo)" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 -24 L5.5 -5.5 L24 0 L5.5 5.5 L0 24 L-5.5 5.5 L-24 0 L-5.5 -5.5 Z" fill="url(#emblem-grad-royal-indigo)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
}

/**
 * MarigoldRoseCard — describe() Just-In-Time Hydration
 * Warm marigold rose glow with 12-axis petal watermark,
 * soft stipple grain, and 12-pointed sunburst star facet chakra emblem.
 */
export function MarigoldRoseCard(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="640" height="260" viewBox="0 0 640 260" fill="none">
      <defs>
        <clipPath id="clip-marigold-rose">
          <rect x="0" y="0" width="640" height="260" rx="20" ry="20" />
        </clipPath>
        <linearGradient id="bg-grad-marigold-rose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC7A91" />
          <stop offset="50%" stopColor="#F29A7E" />
          <stop offset="100%" stopColor="#F6B97A" />
        </linearGradient>
        <radialGradient id="tl-grad-marigold-rose" cx="10%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#EA758D" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#EA758D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tr-grad-marigold-rose" cx="90%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#F3B474" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F3B474" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bot-grad-marigold-rose" cx="50%" cy="108%" r="68%">
          <stop offset="0%" stopColor="#EE8F7C" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#EE8F7C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="center-grad-marigold-rose" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#FDE8D4" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#FDE8D4" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FDE8D4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="emblem-grad-marigold-rose" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.56" />
        </radialGradient>
        <filter id="grain-marigold-rose" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feComponentTransfer in="grayNoise" result="softNoise">
            <feFuncR type="linear" slope="1.6" intercept="-0.3" />
            <feFuncG type="linear" slope="1.6" intercept="-0.3" />
            <feFuncB type="linear" slope="1.6" intercept="-0.3" />
            <feFuncA type="linear" slope="0.132" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g clipPath="url(#clip-marigold-rose)">
        <rect x="0" y="0" width="640" height="260" fill="url(#bg-grad-marigold-rose)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tl-grad-marigold-rose)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tr-grad-marigold-rose)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#bot-grad-marigold-rose)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#center-grad-marigold-rose)" />
        <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2.2" fill="none">
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(0 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(30 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(60 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(90 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(120 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(150 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(180 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(210 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(240 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(270 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(300 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(330 320 130)" />
          <circle cx="320" cy="130" r="84" strokeOpacity="0.16" />
          <circle cx="320" cy="130" r="176" strokeOpacity="0.14" />
        </g>
        <rect x="0" y="0" width="640" height="260" filter="url(#grain-marigold-rose)" />
        <g transform="translate(320, 130)">
          <g fill="url(#emblem-grad-marigold-rose)" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(0)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(30)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(60)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(90)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(120)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(150)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(180)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(210)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(240)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(270)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(300)" />
            <path d="M0 -52 L6 -32 L0 -27 L-6 -32 Z" transform="rotate(330)" />
          </g>
          <circle cx="0" cy="0" r="24" fill="url(#emblem-grad-marigold-rose)" fillOpacity="0.40" stroke="#FFFFFF" strokeWidth="4.5" />
          <circle cx="0" cy="0" r="9.5" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
}

/**
 * SaffronTerracottaCard — execute() Isolated Code Mode
 * Rich saffron terracotta earth gradient with 12-axis petal watermark,
 * textural film grain, and multi-layer sacred Lotus Blossom emblem.
 */
export function SaffronTerracottaCard(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="640" height="260" viewBox="0 0 640 260" fill="none">
      <defs>
        <clipPath id="clip-saffron-terracotta">
          <rect x="0" y="0" width="640" height="260" rx="20" ry="20" />
        </clipPath>
        <linearGradient id="bg-grad-saffron-terracotta" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC8E42" />
          <stop offset="50%" stopColor="#E06B38" />
          <stop offset="100%" stopColor="#D9723F" />
        </linearGradient>
        <radialGradient id="tl-grad-saffron-terracotta" cx="10%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#F09747" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F09747" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tr-grad-saffron-terracotta" cx="90%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#E4763D" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#E4763D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bot-grad-saffron-terracotta" cx="50%" cy="108%" r="68%">
          <stop offset="0%" stopColor="#D6673A" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#D6673A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="center-grad-saffron-terracotta" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#F8BA88" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#F8BA88" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F8BA88" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="emblem-grad-saffron-terracotta" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.46" />
        </linearGradient>
        <filter id="grain-saffron-terracotta" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feComponentTransfer in="grayNoise" result="softNoise">
            <feFuncR type="linear" slope="1.6" intercept="-0.3" />
            <feFuncG type="linear" slope="1.6" intercept="-0.3" />
            <feFuncB type="linear" slope="1.6" intercept="-0.3" />
            <feFuncA type="linear" slope="0.132" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g clipPath="url(#clip-saffron-terracotta)">
        <rect x="0" y="0" width="640" height="260" fill="url(#bg-grad-saffron-terracotta)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tl-grad-saffron-terracotta)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#tr-grad-saffron-terracotta)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#bot-grad-saffron-terracotta)" />
        <rect x="0" y="0" width="640" height="260" fill="url(#center-grad-saffron-terracotta)" />
        <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2.2" fill="none">
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(0 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(30 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(60 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(90 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(120 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(150 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(180 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(210 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(240 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(270 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(300 320 130)" />
          <path d="M320 130 C390 56 484 52 552 130 C484 208 390 204 320 130 Z" transform="rotate(330 320 130)" />
          <circle cx="320" cy="130" r="84" strokeOpacity="0.16" />
          <circle cx="320" cy="130" r="176" strokeOpacity="0.14" />
        </g>
        <rect x="0" y="0" width="640" height="260" filter="url(#grain-saffron-terracotta)" />
        <g transform="translate(320, 130)">
          {/* Outer side petals */}
          <path d="M-20 18 C-44 14 -62 -2 -64 -20 C-44 -20 -28 -6 -16 12 Z" fill="url(#emblem-grad-saffron-terracotta)" fillOpacity="0.72" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M20 18 C44 14 62 -2 64 -20 C44 -20 28 -6 16 12 Z" fill="url(#emblem-grad-saffron-terracotta)" fillOpacity="0.72" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Mid petals */}
          <path d="M-10 16 C-30 4 -40 -20 -36 -42 C-18 -34 -8 -16 -6 10 Z" fill="url(#emblem-grad-saffron-terracotta)" fillOpacity="0.86" stroke="#FFFFFF" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M10 16 C30 4 40 -20 36 -42 C18 -34 8 -16 6 10 Z" fill="url(#emblem-grad-saffron-terracotta)" fillOpacity="0.86" stroke="#FFFFFF" strokeWidth="2.6" strokeLinejoin="round" />
          {/* Center main petal */}
          <path d="M0 -52 C14 -32 18 -4 0 18 C-18 -4 -14 -32 0 -52 Z" fill="url(#emblem-grad-saffron-terracotta)" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
          {/* Lower calyx petals */}
          <path d="M-16 24 C-28 29 -40 27 -48 20 C-36 18 -24 19 -14 22 Z" fill="#FFFFFF" fillOpacity="0.65" />
          <path d="M16 24 C28 29 40 27 48 20 C36 18 24 19 14 22 Z" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Bottom jewel petal */}
          <path d="M0 26 C9 26 14 31 11 38 C8 44 4 48 0 51 C-4 48 -8 44 -11 38 C-14 31 -9 26 0 26 Z" fill="url(#emblem-grad-saffron-terracotta)" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

