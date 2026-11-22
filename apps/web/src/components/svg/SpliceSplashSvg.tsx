import React from 'react';

/**
 * SpliceSplashSvg
 * React SVG component version of apps/web/public/splice-splash.svg
 * Features orchestrated keyframe animations:
 * 1. Bindu pop-in (0s)
 * 2. Loop 1 & 2 draw-in (0.22s, 0.31s)
 * 3. Divider scale-in (0.75s)
 * 4. Wordmark rise from clipPath (0.85s)
 * 5. Mono sub-label fade-in (1.05s)
 *
 * Theme Adaptive: Inherits text-achromatic-ink for stroke and fill.
 */
export function SpliceSplashSvg({ className = 'w-full h-auto max-w-[420px]' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 80"
      fill="none"
      role="img"
      aria-label="Splice by Postpipe"
      className={`${className} text-[#111111] dark:text-[#FAFAFA]`}
    >
      <style>{`
        .sp-bindu {
          transform-box: fill-box;
          transform-origin: center;
          animation: sp-bindu-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) 0s both;
        }
        .sp-loop-1 {
          stroke-dasharray: 111;
          stroke-dashoffset: 111;
          stroke-linecap: round;
          animation: sp-draw 0.64s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
        }
        .sp-loop-2 {
          stroke-dasharray: 111;
          stroke-dashoffset: 111;
          stroke-linecap: round;
          animation: sp-draw 0.64s cubic-bezier(0.22, 1, 0.36, 1) 0.31s both;
        }
        .sp-divider {
          transform-origin: 82px 16px;
          animation: sp-divider-in 0.40s cubic-bezier(0.22, 1, 0.36, 1) 0.75s both;
        }
        .sp-wordmark {
          animation: sp-word-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.85s both;
        }
        .sp-sublabel {
          animation: sp-sub-in 0.50s cubic-bezier(0.22, 1, 0.36, 1) 1.05s both;
        }

        @keyframes sp-bindu-in {
          0%   { opacity: 0; transform: scale(0) rotate(45deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes sp-draw {
          0%   { stroke-dashoffset: 111; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes sp-divider-in {
          0%   { transform: scaleY(0); opacity: 0; }
          100% { transform: scaleY(1); opacity: 0.25; }
        }
        @keyframes sp-word-up {
          0%   { transform: translateY(24px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes sp-sub-in {
          0%   { transform: translateY(6px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0.65; }
        }
      `}</style>
      <defs>
        {/* Loop 1 (+45deg): OVER at top/bottom, UNDER at left/right */}
        <mask id="jali-splash-m1" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="white" />
          <circle cx="17.86" cy="32" r="4.4" fill="black" />
          <circle cx="46.14" cy="32" r="4.4" fill="black" />
        </mask>
        {/* Loop 2 (-45deg): OVER at left/right, UNDER at top/bottom */}
        <mask id="jali-splash-m2" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="white" />
          <circle cx="32" cy="17.86" r="4.4" fill="black" />
          <circle cx="32" cy="46.14" r="4.4" fill="black" />
        </mask>
        {/* Wordmark Rise Clipping Window with descender headroom */}
        <clipPath id="splice-word-clip">
          <rect x="94" y="6" width="180" height="48" />
        </clipPath>
      </defs>

      {/* Jali Splice Mark (centered vertically inside 280x80 at x=8, y=8) */}
      <g transform="translate(8, 8)">
        <g mask="url(#jali-splash-m1)">
          <rect
            className="sp-loop-1"
            x="10"
            y="22"
            width="44"
            height="20"
            rx="10"
            transform="rotate(45 32 32)"
            stroke="currentColor"
            strokeWidth="2.6"
          />
        </g>
        <g mask="url(#jali-splash-m2)">
          <rect
            className="sp-loop-2"
            x="10"
            y="22"
            width="44"
            height="20"
            rx="10"
            transform="rotate(-45 32 32)"
            stroke="currentColor"
            strokeWidth="2.6"
          />
        </g>
        <path className="sp-bindu" d="M 32 26.5 L 37.5 32 L 32 37.5 L 26.5 32 Z" fill="#E85D2A" />
      </g>

      {/* Crisp 1px Vertical Hairline Divider at x=82 */}
      <line className="sp-divider" x1="82" y1="16" x2="82" y2="64" stroke="currentColor" strokeWidth="1" />

      {/* Lowercase Geometric Sans Wordmark rising out of clipPath */}
      <g clipPath="url(#splice-word-clip)">
        <text
          className="sp-wordmark"
          x="98"
          y="44"
          fill="currentColor"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontSize="34"
          fontWeight="600"
          letterSpacing="-0.035em"
        >
          splice
        </text>
      </g>

      {/* Monospace Sub-label */}
      <text
        className="sp-sublabel"
        x="99.5"
        y="61"
        fill="currentColor"
        fontFamily="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="0.11em"
      >
        BY POSTPIPE
      </text>
    </svg>
  );
}

export default SpliceSplashSvg;
