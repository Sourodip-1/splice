'use client';

import React from 'react';
import { JaliMark } from '@/components/svg/JaliLogo';

interface OrchidDuskArchCardProps {
  className?: string;
  showMandala?: boolean;
  children?: React.ReactNode;
}

/**
 * Clean Vercel Geist structural card (replaces legacy OrchidDuskArchCard artwork).
 */
export function OrchidDuskArchCard({
  className = 'w-full aspect-[4/3.5] max-h-[480px] rounded-xl',
  showMandala = true,
  children,
}: OrchidDuskArchCardProps) {
  return (
    <div
      className={`relative overflow-hidden border border-achromatic-border bg-achromatic-surface geist-grid-bg ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 0%, var(--card) 80%)',
        }}
        aria-hidden="true"
      />
      {showMandala && !children && (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-achromatic-border bg-achromatic-bg">
            <JaliMark className="h-7 w-7 text-achromatic-ink" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-achromatic-muted">
              Code Mode Engine
            </p>
            <p className="font-sans text-lg font-semibold tracking-tight text-achromatic-ink">
              &lt; 380 tokens per server
            </p>
            <p className="font-mono text-xs text-achromatic-muted">
              search · describe · execute
            </p>
          </div>
        </div>
      )}
      {children && (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
          {children}
        </div>
      )}
    </div>
  );
}
