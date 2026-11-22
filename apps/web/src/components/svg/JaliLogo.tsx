import React from 'react';

export function JaliMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Splice"
      className={className}
    >
      <defs>
        <mask id="jali-cut-mark">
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
      <rect
        x="20"
        y="6"
        width="24"
        height="52"
        rx="12"
        transform="rotate(45 32 32)"
        stroke="currentColor"
        strokeWidth="2.8"
        mask="url(#jali-cut-mark)"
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
      />
      <polygon points="32,26 38,32 32,38 26,32" fill="#E85D2A" />
    </svg>
  );
}

export function JaliFullLogo({ className = 'h-8' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <JaliMark className="h-7 w-7 text-current shrink-0" />
      <div className="flex flex-col">
        <span className="font-sans font-bold tracking-[-0.03em] text-lg leading-none text-current">
          splice
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-achromatic-muted mt-0.5 leading-none opacity-70">
          BY POSTPIPE
        </span>
      </div>
      <div className="h-6 w-[1px] bg-achromatic-border ml-2" />
    </div>
  );
}
