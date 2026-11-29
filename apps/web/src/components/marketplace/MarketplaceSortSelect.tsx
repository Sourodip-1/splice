'use client';

import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { ThemedSelect } from '@/components/ui/themed-select';

export type MarketplaceSort = 'popularity' | 'rating' | 'newest' | 'trending';

interface MarketplaceSortSelectProps {
  value: MarketplaceSort;
  onChange: (sort: MarketplaceSort) => void;
}

const SORT_OPTIONS: { value: MarketplaceSort; label: string }[] = [
  { value: 'popularity', label: 'Most Saved' },
  { value: 'trending', label: 'Trending' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Recently Added' },
];

export function MarketplaceSortSelect({ value, onChange }: MarketplaceSortSelectProps) {
  return (
    <div className="flex items-center gap-2 font-sans text-xs font-medium">
      <span className="text-achromatic-muted hidden sm:inline-flex items-center gap-1 shrink-0">
        <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
      </span>
      <ThemedSelect
        value={value}
        onChange={(val) => onChange(val as MarketplaceSort)}
        options={SORT_OPTIONS}
        className="w-40"
      />
    </div>
  );
}

