import React from 'react';

/**
 * KolamKnotDivider — Editorial Chapter Break
 * Continuous-line Indian Kolam infinity knot with animated loop trace and pulsing saffron bindu.
 * Automatically adapts to Crisp White & Obsidian Dark themes via currentColor.
 */
export function KolamKnotDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-full h-auto text-neutral-300 dark:text-neutral-800 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 56"
      width="1200"
      height="56"
      fill="none"
    >
      <style>{`
        .kk-loop { stroke-dasharray: 168; stroke-dashoffset: 168; animation: kkDraw 5.5s cubic-bezier(0.22,1,0.36,1) infinite; }
        .kk-bindu { transform-origin: 600px 28px; animation: kkPulse 5.5s ease-in-out infinite; }
        @keyframes kkDraw {
          0% { stroke-dashoffset: 168; opacity: 0.35; }
          38%, 82% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -168; opacity: 0.35; }
        }
        @keyframes kkPulse {
          0%, 100% { transform: scale(0.85); opacity: 0.7; }
          45%, 65% { transform: scale(1.18); opacity: 1; }
        }
      `}</style>
      <defs>
        <linearGradient id="kk-fade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="10%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="90%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="kk-mask">
          <rect x="0" y="0" width="1200" height="56" fill="url(#kk-fade)" />
        </mask>
      </defs>
      <g mask="url(#kk-mask)">
        {/* Left & Right Hairlines with Subtle Stepped End-Ticks */}
        <path d="M0 28 H544 L550 24 H558" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M1200 28 H656 L650 32 H642" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="160" y1="24" x2="160" y2="32" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="1040" y1="24" x2="1040" y2="32" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
      {/* Continuous-Line Indian Kolam Infinity Knot (Subtle Splice Braid Nod) */}
      <path
        d="M570 28 C570 14 588 14 600 28 C612 42 630 42 630 28 C630 14 612 14 600 28 C588 42 570 42 570 28 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        className="kk-loop"
        d="M570 28 C570 14 588 14 600 28 C612 42 630 42 630 28 C630 14 612 14 600 28 C588 42 570 42 570 28 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        fill="none"
      />
      {/* Secondary Vertical Interlocking Loop */}
      <path
        d="M600 10 C610 10 610 20 600 28 C590 36 590 46 600 46 C610 46 610 36 600 28 C590 20 590 10 600 10 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.7"
        fill="none"
      />
      {/* Center Bindu Diamond */}
      <polygon className="kk-bindu" points="600,24.2 603.8,28 600,31.8 596.2,28" fill="#EA580C" />
    </svg>
  );
}

