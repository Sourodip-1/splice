import React from 'react';

export function HeroLotusDome({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 320"
        fill="none"
        className="w-full max-w-5xl mx-auto h-auto text-current opacity-25 dark:opacity-30"
      >
        <style>{`
          @keyframes lotus-rotate {
            0% { transform: rotate(0deg) scale(1); }
            50% { transform: rotate(45deg) scale(1.08); }
            100% { transform: rotate(90deg) scale(1); }
          }
          @keyframes arc-travel {
            from { stroke-dashoffset: 400; }
            to { stroke-dashoffset: 0; }
          }
        `}</style>

        {/* 14 Intersecting Mandala / Spirograph Arcs rising from baseline */}
        <g stroke="currentColor" strokeWidth="0.75" opacity="0.6">
          <path d="M 50 320 Q 200 60 400 40 Q 600 60 750 320" strokeDasharray="6 6" />
          <path d="M 100 320 Q 220 80 400 60 Q 580 80 700 320" />
          <path d="M 150 320 Q 250 100 400 80 Q 550 100 650 320" strokeDasharray="4 4" />
          <path d="M 200 320 Q 280 120 400 100 Q 520 120 600 320" />
          <path d="M 250 320 Q 310 140 400 120 Q 490 140 550 320" strokeDasharray="6 6" />
          <path d="M 300 320 Q 340 160 400 140 Q 460 160 500 320" />
          <path d="M 350 320 Q 370 180 400 160 Q 430 180 450 320" />

          {/* Mirrored diagonal crossing arcs */}
          <path d="M 80 320 C 150 150, 320 80, 400 70" />
          <path d="M 720 320 C 650 150, 480 80, 400 70" />
          <path d="M 160 320 C 220 180, 340 120, 400 110" strokeDasharray="3 3" />
          <path d="M 640 320 C 580 180, 460 120, 400 110" strokeDasharray="3 3" />
          <path d="M 240 320 C 280 210, 360 160, 400 150" />
          <path d="M 560 320 C 520 210, 440 160, 400 150" />
          <path d="M 320 320 C 350 240, 380 200, 400 190" strokeDasharray="4 4" />
        </g>

        {/* 8-Point Indian Lotus Star at Apex */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'lotus-rotate 14s ease-in-out infinite alternate',
          }}
        >
          <circle cx="400" cy="36" r="16" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.4" />
          <circle cx="400" cy="36" r="26" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" fill="none" opacity="0.3" />
          {/* Diamond 1 */}
          <polygon points="400,20 412,36 400,52 388,36" stroke="#E85D2A" strokeWidth="1.2" fill="none" />
          {/* Diamond 2 (Rotated 45 deg) */}
          <polygon
            points="400,20 412,36 400,52 388,36"
            stroke="currentColor"
            strokeWidth="0.8"
            fill="none"
            transform="rotate(45 400 36)"
          />
          {/* Center bindu */}
          <circle cx="400" cy="36" r="2.5" fill="#E85D2A" />
        </g>
      </svg>
    </div>
  );
}

