import React from 'react';

/**
 * Hero Spirograph Lotus Dome (800×320)
 * 14 Intersecting spirograph dome arcs rising from baseline with traveling line traces.
 * Centered above dome apex: enlarged, rotating & breathing 8-point Indian lotus star with saffron bindu.
 * Matches original splice-hero-lotus-dome-animated.svg animation style.
 */
export function HeroLotusDome({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 320"
        fill="none"
        role="img"
        aria-label="Hero Spirograph Lotus Dome"
        className="w-full h-auto text-current"
      >
        <style>{`
          .dm-trace {
            stroke-dasharray: 180 840;
            stroke-linecap: round;
            stroke-dashoffset: 1020;
            opacity: 0;
            animation: dmTrace 6.4s linear infinite;
          }
          .dm-star {
            transform-origin: 400px 142px;
            animation: dmStar 28s linear infinite;
          }
          .dm-star-scale {
            transform-origin: 400px 142px;
            animation: dmBreathe 4.2s ease-in-out infinite;
          }
          @keyframes dmTrace {
            0% { stroke-dashoffset: 1020; opacity: 0.15; }
            30% { opacity: 0.60; }
            70% { opacity: 0.60; }
            100% { stroke-dashoffset: 0; opacity: 0.15; }
          }
          @keyframes dmStar {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes dmBreathe {
            0%, 100% { transform: scale(1.42); }
            50% { transform: scale(1.54); }
          }
        `}</style>
        <defs>
          <linearGradient id="dm-fade-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" />
            <stop offset="60%" stopColor="white" />
            <stop offset="85%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="dm-fade-mask">
            <rect x="0" y="0" width="800" height="320" fill="url(#dm-fade-grad)" />
          </mask>
        </defs>

        {/* 14 Intersecting Spirograph Dome Arcs (Smoothly feathered at bottom baseline) */}
        <g mask="url(#dm-fade-mask)">
          <g stroke="currentColor" strokeWidth="0.85" opacity="0.22">
            <circle cx="237.5" cy="323.3" r="162" />
            <circle cx="247.3" cy="289.4" r="162" />
            <circle cx="264.2" cy="258.3" r="162" />
            <circle cx="287.3" cy="231.5" r="162" />
            <circle cx="315.6" cy="210.2" r="162" />
            <circle cx="347.7" cy="195.5" r="162" />
            <circle cx="382.3" cy="188.0" r="162" />
            <circle cx="417.7" cy="188.0" r="162" />
            <circle cx="452.3" cy="195.5" r="162" />
            <circle cx="484.4" cy="210.2" r="162" />
            <circle cx="512.7" cy="231.5" r="162" />
            <circle cx="535.8" cy="258.3" r="162" />
            <circle cx="552.7" cy="289.4" r="162" />
            <circle cx="562.5" cy="323.3" r="162" />
          </g>
          <g stroke="currentColor" strokeWidth="1.1">
            <circle className="dm-trace" cx="237.5" cy="323.3" r="162" style={{ animationDelay: '0.00s' }} />
            <circle className="dm-trace" cx="247.3" cy="289.4" r="162" style={{ animationDelay: '0.28s' }} />
            <circle className="dm-trace" cx="264.2" cy="258.3" r="162" style={{ animationDelay: '0.56s' }} />
            <circle className="dm-trace" cx="287.3" cy="231.5" r="162" style={{ animationDelay: '0.84s' }} />
            <circle className="dm-trace" cx="315.6" cy="210.2" r="162" style={{ animationDelay: '1.12s' }} />
            <circle className="dm-trace" cx="347.7" cy="195.5" r="162" style={{ animationDelay: '1.40s' }} />
            <circle className="dm-trace" cx="382.3" cy="188.0" r="162" style={{ animationDelay: '1.68s' }} />
            <circle className="dm-trace" cx="417.7" cy="188.0" r="162" style={{ animationDelay: '1.96s' }} />
            <circle className="dm-trace" cx="452.3" cy="195.5" r="162" style={{ animationDelay: '2.24s' }} />
            <circle className="dm-trace" cx="484.4" cy="210.2" r="162" style={{ animationDelay: '2.52s' }} />
            <circle className="dm-trace" cx="512.7" cy="231.5" r="162" style={{ animationDelay: '2.80s' }} />
            <circle className="dm-trace" cx="535.8" cy="258.3" r="162" style={{ animationDelay: '3.08s' }} />
            <circle className="dm-trace" cx="552.7" cy="289.4" r="162" style={{ animationDelay: '3.36s' }} />
            <circle className="dm-trace" cx="562.5" cy="323.3" r="162" style={{ animationDelay: '3.64s' }} />
          </g>
        </g>

        {/* Centerpiece: Enlarged Crisp 8-Point Indian Lotus Star Above Dome Crest */}
        <g className="dm-star-scale">
          <g className="dm-star">
            {/* 4 Cardinal Long Petals */}
            <path d="M 400 118 C 403.8 130, 403.8 134, 400 142 C 396.2 134, 396.2 130, 400 118 Z" fill="currentColor" opacity="0.88" />
            <path d="M 400 166 C 403.8 154, 403.8 150, 400 142 C 396.2 150, 396.2 154, 400 166 Z" fill="currentColor" opacity="0.88" />
            <path d="M 376 142 C 388 138.2, 392 138.2, 400 142 C 392 145.8, 388 145.8, 376 142 Z" fill="currentColor" opacity="0.88" />
            <path d="M 424 142 C 412 138.2, 408 138.2, 400 142 C 408 145.8, 412 145.8, 424 142 Z" fill="currentColor" opacity="0.88" />
            {/* 4 Diagonal Shorter Petals */}
            <g transform="rotate(45 400 142)" opacity="0.68">
              <path d="M 400 126 C 402.8 134, 402.8 136, 400 142 C 397.2 136, 397.2 134, 400 126 Z" fill="currentColor" />
              <path d="M 400 158 C 402.8 150, 402.8 148, 400 142 C 397.2 148, 397.2 150, 400 158 Z" fill="currentColor" />
              <path d="M 384 142 C 392 139.2, 394 139.2, 400 142 C 394 144.8, 392 144.8, 384 142 Z" fill="currentColor" />
              <path d="M 416 142 C 408 139.2, 406 139.2, 400 142 C 406 144.8, 408 144.8, 416 142 Z" fill="currentColor" />
            </g>
          </g>
          <circle cx="400" cy="142" r="3.4" fill="#E85D2A" />
        </g>
      </svg>
    </div>
  );
}
