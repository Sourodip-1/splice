import React from 'react';

/**
 * Splice Icon Mark (32x32) — Minimal monochrome geometric mark.
 * Two precision-cut interlocking diagonal blades representing spliced API streams.
 */
export function JaliMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Splice"
      className={className}
    >
      {/* Upper interlocking slash/blade */}
      <path
        d="M5 10.5L13.5 5H21.5L10.5 14.5L17.5 19.5L14 23L5 16.5V10.5Z"
        fill="currentColor"
      />
      {/* Lower interlocking slash/blade */}
      <path
        d="M27 21.5L18.5 27H10.5L21.5 17.5L14.5 12.5L18 9L27 15.5V21.5Z"
        fill="currentColor"
        opacity="0.72"
      />
    </svg>
  );
}

/**
 * Splice Full Logo — Minimal monochrome mark + Geist "splice" wordmark + "/ POSTPIPE" sub-label.
 */
export function SpliceFullLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 text-current select-none ${className}`}>
      <JaliMark className="h-[68%] aspect-square shrink-0" />
      <div className="flex items-baseline gap-2 leading-none">
        <span className="font-sans text-[19px] font-semibold tracking-[-0.04em] text-current">
          splice
        </span>
        <span className="hidden sm:inline-block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-achromatic-muted">
          / postpipe
        </span>
      </div>
    </div>
  );
}

export const JaliFullLogo = SpliceFullLogo;
export const SpliceMinimalMark = JaliMark;
export const SpliceMark = JaliMark;
