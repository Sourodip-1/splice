'use client';

import React from 'react';
import { Compass, TrendingUp, Clock, Grid } from 'lucide-react';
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

const TABS: { id: MarketplaceTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'recent', label: 'Recently Added', icon: Clock },
  { id: 'categories', label: 'Categories', icon: Grid },
];

export function MarketplaceTabs({ activeTab, onChange, counts }: MarketplaceTabsProps) {
  return (
    <div className="relative inline-flex items-center gap-1 overflow-x-auto rounded-xl border border-achromatic-border bg-achromatic-surface p-1.5 shadow-xs max-w-full no-scrollbar">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative px-3.5 py-1.5 font-sans text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer select-none whitespace-nowrap ${
              isActive
                ? 'text-saffron font-semibold'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabIndicatorCowork"
                className="absolute inset-0 rounded-lg bg-achromatic-bg border border-achromatic-border shadow-2xs"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
              />
            )}
            <Icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? 'text-saffron' : ''}`} />
            <span className="relative z-10">{tab.label}</span>

            {tab.id === 'discover' && (
              <span className="relative z-10 text-[10px] opacity-75">
                ({(counts?.mcps ?? 0) + (counts?.bundles ?? 0)})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

