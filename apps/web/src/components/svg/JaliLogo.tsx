import React from 'react';

/**
 * Splice Icon Mark (64x64) - Concept A "Jali Splice"
 * Two perpendicular ±45° loops with true spliced weave cuts and central saffron diamond bindu.
 */
export function JaliMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Splice — Jali Splice"
      className={className}
    >
      {/* Loop 1 (+45 deg): Over at top/bottom, spliced under at left/right */}
      <g transform="rotate(45 32 32)">
        <path
          d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Loop 2 (-45 deg): Over at left/right, spliced under at top/bottom */}
      <g transform="rotate(-45 32 32)">
        <path
          d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Central Accent Bindu Diamond */}
      <path d="M 32 26.80 L 37.20 32 L 32 37.20 L 26.80 32 Z" fill="#E85D2A" />
    </svg>
  );
}

/**
 * Splice Full Logo (240x64) from apps/web/public/splice-full.svg
 * Icon Mark + Geometric Sans "splice" + Mono Sub-label "BY POSTPIPE"
 */
export function SpliceFullLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 64"
      fill="none"
      role="img"
      aria-label="Splice by Postpipe — Jali Splice"
      className={className}
    >
      {/* Icon Mark (64x64) */}
      {/* Loop 1 (+45 deg): Over at top/bottom, spliced under at left/right */}
      <g transform="rotate(45 32 32)">
        <path
          d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Loop 2 (-45 deg): Over at left/right, spliced under at top/bottom */}
      <g transform="rotate(-45 32 32)">
        <path
          d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Central Accent Bindu Diamond */}
      <path d="M 32 26.80 L 37.20 32 L 32 37.20 L 26.80 32 Z" fill="#E85D2A" />
      {/* Geometric Sans Wordmark */}
      <text
        x="76"
        y="37"
        fill="currentColor"
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontSize="28"
        fontWeight="600"
        letterSpacing="-0.03em"
      >
        splice
      </text>
      {/* Mono Sub-label */}
      <text
        x="77"
        y="52"
        fill="currentColor"
        opacity="0.55"
        fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="10"
        fontWeight="500"
        letterSpacing="0.08em"
      >
        BY POSTPIPE
      </text>
    </svg>
  );
}

// Backward-compatible alias
export const JaliFullLogo = SpliceFullLogo;
export const SpliceMinimalMark = JaliMark;
