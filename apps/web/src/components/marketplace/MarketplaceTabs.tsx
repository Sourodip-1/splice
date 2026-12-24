'use client';

import React from 'react';
import { motion } from 'motion/react';

export type MarketplaceTab = 'discover' | 'trending' | 'recent' | 'categories';

interface MarketplaceTabsProps {
  activeTab: MarketplaceTab;
  onChange: (tab: MarketplaceTab) => void;
  counts?: {
    bundles?: number;
    mcps?: number;
  };
}

const TABS: { id: MarketplaceTab; label: string }[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'trending', label: 'Trending' },
  { id: 'recent', label: 'Recent' },
  { id: 'categories', label: 'Categories' },
];

export function MarketplaceTabs({ activeTab, onChange, counts }: MarketplaceTabsProps) {
  const totalCount = (counts?.mcps ?? 0) + (counts?.bundles ?? 0);

  return (
    <div className="inline-flex items-center gap-0.5 overflow-x-auto rounded-lg border border-achromatic-border bg-achromatic-surface p-0.5 max-w-full no-scrollbar">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors active:scale-[0.97] cursor-pointer select-none ${
              isActive
                ? 'text-achromatic-ink'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="cowork-tab-active"
                className="absolute inset-0 rounded-md bg-achromatic-elevated"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
            {tab.id === 'discover' && (
              <span className="relative z-10 font-mono text-[10.5px] tabular-nums opacity-65">
                {totalCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
