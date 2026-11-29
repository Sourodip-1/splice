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

export type MarketplaceCategory = typeof MARKETPLACE_CATEGORIES[number];

interface MarketplaceCategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function MarketplaceCategoryFilter({
  selectedCategory,
  onSelectCategory,
}: MarketplaceCategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-2 no-scrollbar">
      {MARKETPLACE_CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat || (cat === 'All' && !selectedCategory);

        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat === 'All' ? '' : cat)}
            className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-medium transition cursor-pointer shrink-0 border ${
              isSelected
                ? 'bg-achromatic-ink text-achromatic-bg border-achromatic-ink font-semibold'
                : 'bg-achromatic-surface text-achromatic-ink/80 border-achromatic-border hover:border-achromatic-ink/50 hover:text-achromatic-ink'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

