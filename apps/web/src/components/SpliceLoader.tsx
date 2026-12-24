'use client';

import React from 'react';

export interface SpliceLoaderProps {
  className?: string;
  size?: number | string;
  color?: string;
  variant?: 'default' | 'compact' | 'micro' | 'inline';
  label?: string;
}

/**
 * Minimal Vercel Geist geometric spinner.
 */
export function SpliceLoader({
  className = '',
  size,
  color = 'currentColor',
  variant = 'default',
  label,
}: SpliceLoaderProps) {
  const dimension =
    size ??
    (variant === 'micro' ? 14 : variant === 'compact' ? 20 : variant === 'inline' ? 16 : 24);

  return (
    <span
      role="status"
      aria-label={label || 'Loading'}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="none"
        className="animate-spin"
        style={{ color }}
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.2"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default SpliceLoader;
