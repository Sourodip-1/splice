import React from 'react';

/**
 * 8-Point Indian Lotus Star
 * Sits directly in the center of the editorial headline between "The Registry" and "Engine for"
 * Features continuous smooth rotation, breathing pulse, and central sacred saffron bindu
 */
export function HeroLotusStar({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="Indian Lotus Star"
        className="w-full h-full text-current"
      >
        <style>{`
          .star-spin {
            transform-origin: 32px 32px;
            animation: starRotate 24s linear infinite;
          }
          .star-scale {
            transform-origin: 32px 32px;
            animation: starPulse 3.8s ease-in-out infinite;
          }
          @keyframes starRotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes starPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.14); }
          }
        `}</style>
        <g className="star-scale">
          <g className="star-spin">
            {/* 4 Cardinal Long Petals */}
            <path d="M 32 8 C 35.8 20, 35.8 24, 32 32 C 28.2 24, 28.2 20, 32 8 Z" fill="currentColor" opacity="0.9" />
            <path d="M 32 56 C 35.8 44, 35.8 40, 32 32 C 28.2 40, 28.2 44, 32 56 Z" fill="currentColor" opacity="0.9" />
            <path d="M 8 32 C 20 28.2, 24 28.2, 32 32 C 24 35.8, 20 35.8, 8 32 Z" fill="currentColor" opacity="0.9" />
            <path d="M 56 32 C 44 28.2, 40 28.2, 32 32 C 40 35.8, 44 35.8, 56 32 Z" fill="currentColor" opacity="0.9" />

            {/* 4 Diagonal Shorter Petals */}
            <g transform="rotate(45 32 32)" opacity="0.75">
              <path d="M 32 16 C 34.8 24, 34.8 26, 32 32 C 29.2 26, 29.2 24, 32 16 Z" fill="currentColor" />
              <path d="M 32 48 C 34.8 40, 34.8 38, 32 32 C 29.2 38, 29.2 40, 32 48 Z" fill="currentColor" />
              <path d="M 16 32 C 24 29.2, 26 29.2, 32 32 C 26 34.8, 24 34.8, 16 32 Z" fill="currentColor" />
              <path d="M 48 32 C 40 29.2, 38 29.2, 32 32 C 38 34.8, 40 34.8, 48 32 Z" fill="currentColor" />
            </g>
          </g>
          {/* Central Sacred Saffron Bindu Dot */}
          <circle cx="32" cy="32" r="3.6" fill="#E85D2A" />
        </g>
      </svg>
    </span>
  );
}

/**
 * Hero Spirograph Lotus Dome (800×320)
 * 14 Intersecting spirograph dome arcs rising from baseline with traveling line traces.
 * Features a smooth feathered bottom mask so baseline edges fade naturally into the page background.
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
          @keyframes dmTrace {
            0% { stroke-dashoffset: 1020; opacity: 0.15; }
            30% { opacity: 0.60; }
            70% { opacity: 0.60; }
            100% { stroke-dashoffset: 0; opacity: 0.15; }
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
      </svg>
    </div>
  );
}
