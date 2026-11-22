import React from 'react';

export function JaliLoader({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="status"
      aria-label="Loading..."
      className={className}
    >
      <defs>
        <mask id="jali-loader-cut">
          <rect width="64" height="64" fill="white" />
          <rect
            x="20"
            y="6"
            width="24"
            height="52"
            rx="12"
            transform="rotate(-45 32 32)"
            stroke="black"
            strokeWidth="7.5"
            fill="none"
          />
        </mask>
      </defs>
      <style>{`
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
          25%  { transform: rotate(0deg) scale(1.15); }
          50%  { transform: rotate(90deg) scale(1); }
          75%  { transform: rotate(90deg) scale(1.15); }
          100% { transform: rotate(180deg) scale(1); }
        }
      `}</style>

      {/* Subtle base wireframe (16% opacity) */}
      <rect
        x="20"
        y="6"
        width="24"
        height="52"
        rx="12"
        transform="rotate(45 32 32)"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.16"
        mask="url(#jali-loader-cut)"
      />
      <rect
        x="20"
        y="6"
        width="24"
        height="52"
        rx="12"
        transform="rotate(-45 32 32)"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.16"
      />

      {/* Animated traveling traces */}
      <rect
        x="20"
        y="6"
        width="24"
        height="52"
        rx="12"
        transform="rotate(45 32 32)"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="36 75"
        mask="url(#jali-loader-cut)"
        style={{ animation: 'jali-orbit-a 1.8s linear infinite' }}
      />
      <rect
        x="20"
        y="6"
        width="24"
        height="52"
        rx="12"
        transform="rotate(-45 32 32)"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="36 75"
        style={{ animation: 'jali-orbit-b 1.8s linear infinite' }}
      />

      {/* Pulsing rotating central bindu diamond */}
      <polygon
        points="32,26 38,32 32,38 26,32"
        fill="#E85D2A"
        style={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          animation: 'jali-bindu-step 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        }}
      />
    </svg>
  );
}

