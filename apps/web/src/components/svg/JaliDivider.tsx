import React from 'react';

/**
 * Jali Section Divider (800×44)
 * Full-width symmetrical hairline rails with open-diamond end-caps
 * Complete 3-diamond center Indian Jali lattice with central saffron bindu
 * 100% closed geometric polygons - zero missing lines, zero broken gaps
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
        className="w-full max-w-5xl h-8 text-current opacity-75 hover:opacity-100 transition duration-300"
      >
        <style>{`
          .jd-rail {
            stroke-dasharray: 340;
            stroke-dashoffset: 0;
            animation: jdRailGlow 4s ease-in-out infinite alternate;
          }
          .jd-lattice {
            animation: jdLatticeShimmer 3.6s ease-in-out infinite alternate;
          }
          .jd-bindu {
            transform-origin: 400px 22px;
            animation: jdBinduPulse 3.6s ease-in-out infinite;
          }
          @keyframes jdRailGlow {
            0% { opacity: 0.35; }
            100% { opacity: 0.7; }
          }
          @keyframes jdLatticeShimmer {
            0% { opacity: 0.8; }
            100% { opacity: 1; }
          }
          @keyframes jdBinduPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.25); }
          }
        `}</style>

        {/* Horizontal Hairline Rails */}
        <line x1="32" y1="22" x2="364" y2="22" stroke="currentColor" strokeWidth="1" className="jd-rail" />
        <line x1="436" y1="22" x2="768" y2="22" stroke="currentColor" strokeWidth="1" className="jd-rail" />

        {/* Left Open-Diamond End-Cap */}
        <polygon points="20,22 26,17 32,22 26,27" stroke="currentColor" strokeWidth="1.15" fill="none" opacity="0.65" />

        {/* Right Open-Diamond End-Cap */}
        <polygon points="768,22 774,17 780,22 774,27" stroke="currentColor" strokeWidth="1.15" fill="none" opacity="0.65" />

        {/* Complete 3-Diamond Indian Jali Lattice at Center (x=400) - Guaranteed Closed */}
        <g className="jd-lattice">
          {/* Left Flanking Diamond */}
          <polygon points="364,22 374,14 384,22 374,30" stroke="currentColor" strokeWidth="1.25" fill="none" />

          {/* Center Primary Diamond - Full Symmetrical 32x28 Diamond */}
          <polygon points="384,22 400,8 416,22 400,36" stroke="currentColor" strokeWidth="1.35" fill="none" />

          {/* Center Inner Saffron Accent Diamond */}
          <polygon points="392,22 400,14 408,22 400,30" stroke="#E85D2A" strokeWidth="1.1" fill="none" opacity="0.8" />

          {/* Right Flanking Diamond */}
          <polygon points="416,22 426,14 436,22 426,30" stroke="currentColor" strokeWidth="1.25" fill="none" />
        </g>

        {/* Central Saffron Bindu Dot */}
        <circle className="jd-bindu" cx="400" cy="22" r="3" fill="#E85D2A" />
      </svg>
    </div>
  );
}
