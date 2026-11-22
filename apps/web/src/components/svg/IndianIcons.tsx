import React from 'react';

/**
 * Graduated 3-Star Rangoli Motif (Mirrored left & right)
 */
export function RangoliStars({ className = 'h-3 text-current' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 opacity-60 ${className}`}>
      {/* Small */}
      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-current">
        <polygon points="6,0 7,4 11,4 8,7 9,11 6,8 3,11 4,7 1,4 5,4" />
      </svg>
      {/* Medium */}
      <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current text-saffron">
        <polygon points="8,0 9.5,5.5 15,5.5 10.5,9 12,14.5 8,11 4,14.5 5.5,9 1,5.5 6.5,5.5" />
      </svg>
      {/* Large */}
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 fill-current">
        <polygon points="10,0 12,7 19,7 13.5,11.5 15.5,18.5 10,14 4.5,18.5 6.5,11.5 1,7 8,7" />
      </svg>
    </div>
  );
}

/**
 * Yantra Search Reticle (v2 minimal): Clean diamond-in-circle crosshair with subtle rotating tick marks.
 */
export function YantraSearchReticle({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <polygon points="16,8 24,16 16,24 8,16" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <circle cx="16" cy="16" r="2" fill="#E85D2A" />
      {/* Crosshair ticks */}
      <line x1="16" y1="2" x2="16" y2="5" stroke="currentColor" strokeWidth="1" />
      <line x1="16" y1="27" x2="16" y2="30" stroke="currentColor" strokeWidth="1" />
      <line x1="2" y1="16" x2="5" y2="16" stroke="currentColor" strokeWidth="1" />
      <line x1="27" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Agni Execute Core (v2 minimal): Minimalist geometric flame/diamond chevron with a pulsing saffron spark.
 */
export function AgniExecuteCore({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <polygon points="16,4 26,16 16,28 6,16" stroke="currentColor" strokeWidth="1" fill="none" />
      <polygon points="16,10 22,16 16,22 10,16" stroke="#E85D2A" strokeWidth="1.2" fill="none" />
      <circle cx="16" cy="16" r="2" fill="#E85D2A" />
      <polyline points="14,16 16,13 18,16" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Sutra Schema Scroll: Minimal vertical hairline scroll with condensed TypeScript type lines.
 */
export function SutraSchemaScroll({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <rect x="7" y="5" width="18" height="22" rx="2" stroke="currentColor" strokeWidth="1" fill="none" />
      <line x1="11" y1="10" x2="17" y2="10" stroke="#E85D2A" strokeWidth="1.2" />
      <line x1="11" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="0.8" />
      <line x1="11" y1="19" x2="19" y2="19" stroke="currentColor" strokeWidth="0.8" />
      <line x1="11" y1="23" x2="15" y2="23" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * Kolam Auto-Ingest: Simple continuous 2-loop Kolam infinity cycle with traveling saffron dot.
 */
export function KolamAutoIngest({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <circle cx="11" cy="16" r="6" stroke="currentColor" strokeWidth="1" />
      <circle cx="21" cy="16" r="6" stroke="currentColor" strokeWidth="1" />
      <polygon points="16,13 18,16 16,19 14,16" fill="#E85D2A" />
    </svg>
  );
}

