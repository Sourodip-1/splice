import React from 'react';

/**
 * Jali Section Divider (800×44)
 * Exact match to /assets/splice-jali-divider.svg
 * Full-width symmetrical hairline rails with open-diamond end-caps
 * Complete 3-diamond center Jali lattice with center-outward animated draw
 */
export function JaliDivider({ className = 'w-full my-12' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 44"
        fill="none"
        role="img"
        aria-label="Jali Section Divider Complete"
        className="w-full max-w-5xl h-8 text-current opacity-60 hover:opacity-100 transition duration-300"
      >
        <style>{`
          .jd-rail {
            stroke-dasharray: 340;
            stroke-dashoffset: 340;
            animation: jdDrawRail 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
          }
          .jd-lattice {
            stroke-dasharray: 64;
            stroke-dashoffset: 64;
            animation: jdDrawLattice 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
          }
          .jd-shimmer {
            animation: jdShimmer 3.6s ease-in-out infinite;
          }
          .jd-bindu {
            transform-origin: 400px 22px;
            animation: jdBindu 3.6s ease-in-out infinite;
          }
          @keyframes jdDrawRail {
            0% { stroke-dashoffset: 340; opacity: 0.25; }
            45%, 100% { stroke-dashoffset: 0; opacity: 0.45; }
          }
          @keyframes jdDrawLattice {
            0% { stroke-dashoffset: 64; opacity: 0.3; }
            35%, 100% { stroke-dashoffset: 0; opacity: 0.9; }
          }
          @keyframes jdShimmer {
            0%, 100% { opacity: 0.55; }
            50% { opacity: 1; }
          }
          @keyframes jdBindu {
            0%, 100% { transform: scale(0.9); }
            50% { transform: scale(1.2); }
          }
        `}</style>

        {/* Faint Full-Width Hairline Track (Always Visible Structure) */}
        <line x1="26" y1="22" x2="364" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.14" />
        <line x1="436" y1="22" x2="774" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.14" />

        {/* Center-Outward Animated Hairline Rails (Left: 364 -> 26, Right: 436 -> 774) */}
        <path className="jd-rail" d="M 364 22 L 26 22" stroke="currentColor" strokeWidth="1" />
        <path className="jd-rail" d="M 436 22 L 774 22" stroke="currentColor" strokeWidth="1" />

        {/* Crisp Open-Diamond End-Caps at x=16..26 and x=774..784 */}
        <path d="M 21 17 L 26 22 L 21 27 L 16 22 Z" stroke="currentColor" strokeWidth="1.15" opacity="0.55" />
        <path d="M 779 17 L 784 22 L 779 27 L 774 22 Z" stroke="currentColor" strokeWidth="1.15" opacity="0.55" />

        {/* Complete 3-Diamond Indian Jali Lattice at Center (x=400) */}
        <g className="jd-shimmer">
          {/* Left Flanking Diamond */}
          <path className="jd-lattice" d="M 364 22 L 374 14 L 384 22 L 374 30 Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Center Primary Diamond */}
          <path className="jd-lattice" d="M 384 22 L 400 9 L 416 22 L 400 35 Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          {/* Right Flanking Diamond */}
          <path className="jd-lattice" d="M 416 22 L 426 14 L 436 22 L 426 30 Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </g>

        {/* Central Accent Bindu */}
        <circle className="jd-bindu" cx="400" cy="22" r="3" fill="#E85D2A" />
      </svg>
    </div>
  );
}
