import React from 'react';

/**
 * CoWork Multi-Splicing Loom SVG
 * Features 3 input API streams (Stripe, GitHub, Slack) weaving through a Kolam braid
 * into a single unified QuickJS isolate thread with animated flow pulses.
 */
export function SpliceCoworkLoomSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 520 220"
      fill="none"
      role="img"
      aria-label="CoWork Multi-Splicing Loom"
      className={className}
    >
      <style>{`
        .lm-p1 { stroke-dasharray: 26 220; stroke-linecap: round; animation: lmFlow 2.2s linear infinite; }
        .lm-p2 { stroke-dasharray: 26 220; stroke-linecap: round; animation: lmFlow 2.2s linear infinite 0.55s; }
        .lm-p3 { stroke-dasharray: 26 220; stroke-linecap: round; animation: lmFlow 2.2s linear infinite 1.1s; }
        .lm-out { stroke-dasharray: 34 96; stroke-linecap: round; animation: lmOut 1.1s linear infinite; }
        .lm-tip { animation: lmTip 1.1s ease-in-out infinite; transform-origin: 486px 110px; }
        @keyframes lmFlow { from { stroke-dashoffset: 246; } to { stroke-dashoffset: 0; } }
        @keyframes lmOut { from { stroke-dashoffset: 130; } to { stroke-dashoffset: 0; } }
        @keyframes lmTip { 0%,100% { transform: scale(1); } 50% { transform: scale(1.2); } }
      `}</style>
      <defs>
        {/* Mask for over/under Kolam braid gaps on center strand */}
        <mask id="lm-weave-m" maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="220">
          <rect width="520" height="220" fill="white" />
          <circle cx="220" cy="110" r="6" fill="black" />
          <circle cx="290" cy="110" r="6" fill="black" />
        </mask>
      </defs>

      {/* Left Input Labels & 4-Point Lotus Markers */}
      <g
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.08em"
        fill="currentColor"
      >
        <path d="M 32 45 L 34 50 L 39 52 L 34 54 L 32 59 L 30 54 L 25 52 L 30 50 Z" fill="#635BFF" />
        <text x="48" y="55.5" fill="currentColor">STRIPE</text>

        <path d="M 32 103 L 34 108 L 39 110 L 34 112 L 32 117 L 30 112 L 25 110 L 30 108 Z" fill="#E85D2A" />
        <text x="48" y="113.5" fill="currentColor">GITHUB</text>

        <path d="M 32 161 L 34 166 L 39 168 L 34 170 L 32 175 L 30 170 L 25 168 L 30 166 Z" fill="#ECB22E" />
        <text x="48" y="171.5" fill="currentColor">SLACK</text>
      </g>

      {/* Subtle Loom Framing Diamonds */}
      <path d="M 255 62 L 263 70 L 255 78 L 247 70 Z" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M 255 142 L 263 150 L 255 158 L 247 150 Z" stroke="currentColor" strokeWidth="1" opacity="0.2" />

      {/* Base Kolam Braid Paths */}
      <g stroke="currentColor" strokeWidth="1.5" opacity="0.22" fill="none">
        <path id="lm-s1" d="M 106 52 L 152 52 C 194 52, 200 110, 220 110 C 242 110, 250 144, 272 144 C 292 144, 304 110, 344 110" />
        <path id="lm-s2" d="M 106 110 L 344 110" mask="url(#lm-weave-m)" />
        <path id="lm-s3" d="M 106 168 L 152 168 C 194 168, 200 110, 220 110 C 242 110, 250 76, 272 76 C 292 76, 304 110, 344 110" />
      </g>

      {/* Animated Data Pulses Weaving Through the Braid */}
      <path className="lm-p1" d="M 106 52 L 152 52 C 194 52, 200 110, 220 110 C 242 110, 250 144, 272 144 C 292 144, 304 110, 344 110" stroke="#635BFF" strokeWidth="2.2" />
      <path className="lm-p2" d="M 106 110 L 344 110" mask="url(#lm-weave-m)" stroke="#E85D2A" strokeWidth="2.2" />
      <path className="lm-p3" d="M 106 168 L 152 168 C 194 168, 200 110, 220 110 C 242 110, 250 76, 272 76 C 292 76, 304 110, 344 110" stroke="#ECB22E" strokeWidth="2.2" />

      {/* Splice Convergence Node */}
      <path d="M 344 103 L 351 110 L 344 117 L 337 110 Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <circle cx="344" cy="110" r="2.6" fill="#E85D2A" />

      {/* Unified High-Speed Output Thread */}
      <line x1="351" y1="110" x2="480" y2="110" stroke="currentColor" strokeWidth="1.6" opacity="0.25" />
      <line className="lm-out" x1="351" y1="110" x2="480" y2="110" stroke="#E85D2A" strokeWidth="2.5" />
      <path className="lm-tip" d="M 486 103.5 L 492.5 110 L 486 116.5 L 479.5 110 Z" fill="#E85D2A" />

      {/* Output Labels */}
      <text
        x="422"
        y="92"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        UNIFIED SANDBOX
      </text>
      <text
        x="422"
        y="132"
        textAnchor="middle"
        fill="currentColor"
        opacity="0.6"
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize="9"
      >
        stripe.* · github.* · slack.*
      </text>
    </svg>
  );
}

export default SpliceCoworkLoomSvg;

