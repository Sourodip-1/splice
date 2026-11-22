import React from 'react';

/**
 * 8-Point Indian Lotus Star
 * Sits proudly centered above the hero headline with guaranteed zero overlap.
 * Features 4 cardinal long petals, 4 diagonal short petals, and a central Indian Saffron bindu (#E85D2A).
 */
export function LotusStar({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Indian Lotus Star"
      className={className}
    >
      <style>{`
        .ls-rot {
          transform-origin: 32px 32px;
          animation: lsRot 28s linear infinite;
        }
        .ls-pulse {
          transform-origin: 32px 32px;
          animation: lsBreathe 4.2s ease-in-out infinite;
        }
        @keyframes lsRot {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes lsBreathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>
      <g className="ls-pulse">
        <g className="ls-rot">
          {/* 4 Cardinal Long Petals */}
          <path d="M 32 8 C 35.8 20, 35.8 24, 32 32 C 28.2 24, 28.2 20, 32 8 Z" fill="currentColor" opacity="0.88" />
          <path d="M 32 56 C 35.8 44, 35.8 40, 32 32 C 28.2 40, 28.2 44, 32 56 Z" fill="currentColor" opacity="0.88" />
          <path d="M 8 32 C 20 28.2, 24 28.2, 32 32 C 24 35.8, 20 35.8, 8 32 Z" fill="currentColor" opacity="0.88" />
          <path d="M 56 32 C 44 28.2, 40 28.2, 32 32 C 40 35.8, 44 35.8, 56 32 Z" fill="currentColor" opacity="0.88" />
          {/* 4 Diagonal Shorter Petals */}
          <g transform="rotate(45 32 32)" opacity="0.68">
            <path d="M 32 16 C 34.8 24, 34.8 26, 32 32 C 29.2 26, 29.2 24, 32 16 Z" fill="currentColor" />
            <path d="M 32 48 C 34.8 40, 34.8 38, 32 32 C 29.2 38, 29.2 40, 32 48 Z" fill="currentColor" />
            <path d="M 16 32 C 24 29.2, 26 29.2, 32 32 C 26 34.8, 24 34.8, 16 32 Z" fill="currentColor" />
            <path d="M 48 32 C 40 29.2, 38 29.2, 32 32 C 38 34.8, 40 34.8, 48 32 Z" fill="currentColor" />
          </g>
        </g>
        <circle cx="32" cy="32" r="3.2" fill="#E85D2A" />
      </g>
    </svg>
  );
}

/**
 * Hero Spirograph Lotus Dome (800×320)
 * 14 Intersecting spirograph dome arcs rising from baseline with traveling line traces
 * Uses negative animation delays so wave traces animate continuously across the entire dome from t=0.
 */
export function HeroLotusDome({
  className = '',
  showStar = true,
}: {
  className?: string;
  showStar?: boolean;
}) {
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
            animation: dmTrace 6.4s linear infinite;
            will-change: stroke-dashoffset, opacity;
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
            0% { stroke-dashoffset: 1020; opacity: 0.35; }
            50% { opacity: 0.85; }
            100% { stroke-dashoffset: 0; opacity: 0.35; }
          }
          @keyframes dmStar {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes dmBreathe {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.07); }
          }
        `}</style>
        <defs>
          <clipPath id="dm-clip">
            <rect x="0" y="0" width="800" height="320" />
          </clipPath>
        </defs>

        {/* 14 Intersecting Spirograph Dome Arcs (Faint Hairline Base + Animated Line Trace) */}
        <g clipPath="url(#dm-clip)">
          <g stroke="currentColor" strokeWidth="1.0" opacity="0.32">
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
          <g stroke="currentColor" strokeWidth="1.25">
            <circle className="dm-trace" cx="237.5" cy="323.3" r="162" style={{ animationDelay: '-0.00s' }} />
            <circle className="dm-trace" cx="247.3" cy="289.4" r="162" style={{ animationDelay: '-0.46s' }} />
            <circle className="dm-trace" cx="264.2" cy="258.3" r="162" style={{ animationDelay: '-0.91s' }} />
            <circle className="dm-trace" cx="287.3" cy="231.5" r="162" style={{ animationDelay: '-1.37s' }} />
            <circle className="dm-trace" cx="315.6" cy="210.2" r="162" style={{ animationDelay: '-1.83s' }} />
            <circle className="dm-trace" cx="347.7" cy="195.5" r="162" style={{ animationDelay: '-2.29s' }} />
            <circle className="dm-trace" cx="382.3" cy="188.0" r="162" style={{ animationDelay: '-2.74s' }} />
            <circle className="dm-trace" cx="417.7" cy="188.0" r="162" style={{ animationDelay: '-3.20s' }} />
            <circle className="dm-trace" cx="452.3" cy="195.5" r="162" style={{ animationDelay: '-3.66s' }} />
            <circle className="dm-trace" cx="484.4" cy="210.2" r="162" style={{ animationDelay: '-4.11s' }} />
            <circle className="dm-trace" cx="512.7" cy="231.5" r="162" style={{ animationDelay: '-4.57s' }} />
            <circle className="dm-trace" cx="535.8" cy="258.3" r="162" style={{ animationDelay: '-5.03s' }} />
            <circle className="dm-trace" cx="552.7" cy="289.4" r="162" style={{ animationDelay: '-5.49s' }} />
            <circle className="dm-trace" cx="562.5" cy="323.3" r="162" style={{ animationDelay: '-5.94s' }} />
          </g>
        </g>

        {/* Centerpiece: Crisp 8-Point Indian Lotus Star Above Dome Crest (optional if showStar=true) */}
        {showStar && (
          <g className="dm-star-scale">
            <g className="dm-star">
              {/* 4 Cardinal Long Petals */}
              <path d="M 400 118 C 403.8 130, 403.8 134, 400 142 C 396.2 134, 396.2 130, 400 118 Z" fill="currentColor" opacity="0.85" />
              <path d="M 400 166 C 403.8 154, 403.8 150, 400 142 C 396.2 150, 396.2 154, 400 166 Z" fill="currentColor" opacity="0.85" />
              <path d="M 376 142 C 388 138.2, 392 138.2, 400 142 C 392 145.8, 388 145.8, 376 142 Z" fill="currentColor" opacity="0.85" />
              <path d="M 424 142 C 412 138.2, 408 138.2, 400 142 C 408 145.8, 412 145.8, 424 142 Z" fill="currentColor" opacity="0.85" />
              {/* 4 Diagonal Shorter Petals */}
              <g transform="rotate(45 400 142)" opacity="0.65">
                <path d="M 400 126 C 402.8 134, 402.8 136, 400 142 C 397.2 136, 397.2 134, 400 126 Z" fill="currentColor" />
                <path d="M 400 158 C 402.8 150, 402.8 148, 400 142 C 397.2 148, 397.2 150, 400 158 Z" fill="currentColor" />
                <path d="M 384 142 C 392 139.2, 394 139.2, 400 142 C 394 144.8, 392 144.8, 384 142 Z" fill="currentColor" />
                <path d="M 416 142 C 408 139.2, 406 139.2, 400 142 C 406 144.8, 408 144.8, 416 142 Z" fill="currentColor" />
              </g>
            </g>
            <circle cx="400" cy="142" r="3.2" fill="#E85D2A" />
          </g>
        )}
      </svg>
    </div>
  );
}
