'use client';

import React from 'react';

export interface SpliceLoaderProps {
  className?: string;
  size?: number;
  label?: string;
}

/**
 * SpliceLoader
 * Theme-adaptive counter-rotating loop traces and stepping bindu from apps/web/public/splice-loader.svg.
 * Adapts to currentColor (inherits light ink, dark ink, or white/saffron inside buttons).
 * Designed for button actions, spinners, and async micro-interactions.
 */
export function SpliceLoader({
  className = 'w-4 h-4',
  size = 18,
  label,
}: SpliceLoaderProps) {
  return (
    <span className="inline-flex items-center gap-2 select-none pointer-events-none text-current">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        role="status"
        aria-label="Splice Loading"
        width={size}
        height={size}
        className={`${className} shrink-0 text-current`}
      >
        <style>{`
          .jali-trace-a {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: jali-orbit-a 1.6s linear infinite;
          }
          .jali-trace-b {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: jali-orbit-b 1.6s linear infinite;
          }
          .jali-bindu {
            transform-box: fill-box;
            transform-origin: center;
            animation: jali-bindu-step 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
          @keyframes jali-orbit-a {
            from { stroke-dashoffset: 0; }
            to   { stroke-dashoffset: -111; }
          }
          @keyframes jali-orbit-b {
            from { stroke-dashoffset: 0; }
            to   { stroke-dashoffset: 111; }
          }
          @keyframes jali-bindu-step {
            0%   { transform: rotate(0deg) scale(1); }
            25%  { transform: rotate(0deg) scale(1.16); }
            50%  { transform: rotate(90deg) scale(1); }
            75%  { transform: rotate(90deg) scale(1.16); }
            100% { transform: rotate(180deg) scale(1); }
          }
        `}</style>
        <defs>
          <mask id="splice-loader-m1" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="17.86" cy="32" r="4.4" fill="black" />
            <circle cx="46.14" cy="32" r="4.4" fill="black" />
          </mask>
          <mask id="splice-loader-m2" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="32" cy="17.86" r="4.4" fill="black" />
            <circle cx="32" cy="46.14" r="4.4" fill="black" />
          </mask>
        </defs>

        {/* Base Structural Wireframe (subtle track) */}
        <g mask="url(#splice-loader-m1)" opacity="0.22">
          <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(45 32 32)" stroke="currentColor" strokeWidth="2.6" />
        </g>
        <g mask="url(#splice-loader-m2)" opacity="0.22">
          <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(-45 32 32)" stroke="currentColor" strokeWidth="2.6" />
        </g>

        {/* Counter-rotating traveling weave pulses */}
        <g mask="url(#splice-loader-m1)">
          <rect className="jali-trace-a" x="10" y="22" width="44" height="20" rx="10" transform="rotate(45 32 32)" stroke="currentColor" strokeWidth="2.8" />
        </g>
        <g mask="url(#splice-loader-m2)">
          <rect className="jali-trace-b" x="10" y="22" width="44" height="20" rx="10" transform="rotate(-45 32 32)" stroke="currentColor" strokeWidth="2.8" />
        </g>

        {/* Stepping Sacred Saffron Bindu */}
        <path className="jali-bindu" d="M 32 26.5 L 37.5 32 L 32 37.5 L 26.5 32 Z" fill="#E85D2A" />
      </svg>
      {label && <span className="font-mono text-xs">{label}</span>}
    </span>
  );
}

export default SpliceLoader;
