'use client';

import React from 'react';
import { SpliceLoader } from '@/components/SpliceLoader';

export function MarketplaceSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="py-24 flex flex-col items-center justify-center gap-3.5">
      <SpliceLoader className="w-12 h-12" />
      <p className="font-mono text-xs text-achromatic-muted">Loading community catalog...</p>
    </div>
  );
}

