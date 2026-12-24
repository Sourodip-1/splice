'use client';

import React from 'react';

export const MARKETPLACE_CATEGORIES = [
  'All',
  'Developer Tools',
  'DevOps & Cloud',
  'Security & Auth',
  'Databases',
  'Communication',
  'AI & ML',
  'Productivity',
  'Monitoring',
] as const;

export type MarketplaceCategory = (typeof MARKETPLACE_CATEGORIES)[number];

interface MarketplaceCategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function MarketplaceCategoryFilter({
  selectedCategory,
  onSelectCategory,
}: MarketplaceCategoryFilterProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar whitespace-nowrap">
      {MARKETPLACE_CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat || (cat === 'All' && !selectedCategory);

        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat === 'All' ? '' : cat)}
            className={`h-7 rounded-full border px-3 text-[11.5px] font-medium transition-all active:scale-[0.96] cursor-pointer shrink-0 ${
              isSelected
                ? 'border-achromatic-ink bg-achromatic-ink text-achromatic-bg'
                : 'border-achromatic-border bg-achromatic-surface text-achromatic-muted hover:border-achromatic-ink/30 hover:text-achromatic-ink'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
