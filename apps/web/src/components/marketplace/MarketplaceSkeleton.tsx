'use client';

import React from 'react';

export function MarketplaceSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-achromatic-border bg-achromatic-surface p-2.5 animate-pulse"
        >
          <div className="h-[132px] rounded-[11px] border border-achromatic-border bg-achromatic-bg" />
          <div className="px-1.5 pt-3 pb-1 space-y-3">
            <div className="space-y-1.5">
              <div className="h-4 w-2/5 rounded bg-achromatic-elevated" />
              <div className="h-3 w-full rounded bg-achromatic-elevated" />
              <div className="h-3 w-3/4 rounded bg-achromatic-elevated" />
            </div>
            <div className="h-8 w-full rounded-[9px] bg-achromatic-bg border border-achromatic-border" />
            <div className="flex gap-2">
              <div className="h-8 flex-1 rounded-[9px] bg-achromatic-elevated" />
              <div className="h-8 flex-1 rounded-[9px] bg-achromatic-elevated" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
