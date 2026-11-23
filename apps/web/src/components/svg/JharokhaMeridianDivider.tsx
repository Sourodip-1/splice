import React from 'react';

/**
 * JharokhaMeridianDivider — Hero → Marquee
 * Full-width meridian hairline rising into a cusped Jharokha ogee arch at center
 * with 8-point Splice star and saffron bindu.
 * Automatically adapts to Crisp White & Obsidian Dark themes via currentColor.
 */
export function JharokhaMeridianDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-full h-auto text-neutral-300 dark:text-neutral-800 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 64"
      width="1200"
      height="64"
      fill="none"
    >
      <defs>
        <linearGradient id="jm-fade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="8%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="92%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="jm-mask">
          <rect x="0" y="0" width="1200" height="64" fill="url(#jm-fade)" />
        </mask>
      </defs>
      <g mask="url(#jm-mask)">
        {/* Full-width meridian hairline rising into a cusped Jharokha ogee arch at x=600 */}
        <path
          d="M0 38 H484 C500 38 510 26 526 26 C540 26 548 31 560 31 C574 31 588 18 600 8 C612 18 626 31 640 31 C652 31 660 26 674 26 C690 26 700 38 716 38 H1200"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Subtle inner baseline chord beneath the arch */}
        <line
          x1="518"
          y1="50"
          x2="682"
          y2="50"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.55"
          vectorEffect="non-scaling-stroke"
        />
        {/* End coordinate ticks */}
        <line
          x1="120"
          y1="34"
          x2="120"
          y2="42"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1080"
          y1="34"
          x2="1080"
          y2="42"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Flanking coordinate diamonds */}
        <polygon points="456,34 460,38 456,42 452,38" stroke="currentColor" strokeWidth="1" fill="none" />
        <polygon points="744,34 748,38 744,42 740,38" stroke="currentColor" strokeWidth="1" fill="none" />
        {/* Centered 8-Point Splice Star inside the Jharokha Arch */}
        <g transform="translate(600, 36)">
          <path
            d="M0 -13 L2.2 -3.4 L10 -10 L3.4 -2.2 L13 0 L3.4 2.2 L10 10 L2.2 3.4 L0 13 L-2.2 3.4 L-10 10 L-3.4 2.2 L-13 0 L-3.4 -2.2 L-10 -10 L-2.2 -3.4 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="0" cy="0" r="2.6" fill="#EA580C" />
        </g>
      </g>
    </svg>
  );
}

