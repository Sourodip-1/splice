'use client';

import React, { useId } from 'react';

export interface SpliceLoaderProps {
  className?: string;
  size?: number;
  label?: string;
}

/**
 * SpliceLoader
 * Theme-adaptive counter-rotating loop traces and stepping bindu.
 * Adapts to currentColor (inherits light ink #141413 in Light Mode, dark ink #FAF9F6 in Dark Mode).
 * High contrast, visible on any background.
 */
export function SpliceLoader({
  className = 'w-6 h-6',
  size,
  label,
}: SpliceLoaderProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const m1Id = `splice-load-m1-${uid}`;
  const m2Id = `splice-load-m2-${uid}`;

  return (
    <span className="inline-flex flex-col items-center justify-center gap-2 select-none pointer-events-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        role="status"
        aria-label="Splice Loading"
        width={size}
        height={size}
        className={`${className} shrink-0 text-achromatic-ink dark:text-achromatic-ink`}
      >
        <style>{`
          .jali-trace-a-${uid} {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: jali-orbit-a 1.6s linear infinite;
          }
          .jali-trace-b-${uid} {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: jali-orbit-b 1.6s linear infinite;
          }
          .jali-bindu-${uid} {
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
          <mask id={m1Id} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="17.86" cy="32" r="4.4" fill="black" />
            <circle cx="46.14" cy="32" r="4.4" fill="black" />
          </mask>
          <mask id={m2Id} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="32" cy="17.86" r="4.4" fill="black" />
            <circle cx="32" cy="46.14" r="4.4" fill="black" />
          </mask>
        </defs>

        {/* Base Structural Wireframe (neutral subtle track visible in both light & dark) */}
        <g mask={`url(#${m1Id})`} opacity="0.3">
          <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(45 32 32)" stroke="currentColor" strokeWidth="2.6" />
        </g>
        <g mask={`url(#${m2Id})`} opacity="0.3">
          <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(-45 32 32)" stroke="currentColor" strokeWidth="2.6" />
        </g>

        {/* Counter-rotating traveling weave pulses in vibrant brand saffron */}
        <g mask={`url(#${m1Id})`}>
          <rect className={`jali-trace-a-${uid}`} x="10" y="22" width="44" height="20" rx="10" transform="rotate(45 32 32)" stroke="#E85D2A" strokeWidth="3" />
        </g>
        <g mask={`url(#${m2Id})`}>
          <rect className={`jali-trace-b-${uid}`} x="10" y="22" width="44" height="20" rx="10" transform="rotate(-45 32 32)" stroke="#E85D2A" strokeWidth="3" />
        </g>

        {/* Stepping Sacred Saffron Bindu */}
        <path className={`jali-bindu-${uid}`} d="M 32 26.5 L 37.5 32 L 32 37.5 L 26.5 32 Z" fill="#E85D2A" />
      </svg>
      {label && <span className="font-mono text-xs text-achromatic-muted">{label}</span>}
    </span>
  );
}

export default SpliceLoader;
