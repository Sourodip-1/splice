'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { MarketplaceHeader } from '@/components/marketplace/MarketplaceHeader';
import { MarketplaceSearchBar } from '@/components/marketplace/MarketplaceSearchBar';
import { MarketplaceTabs, MarketplaceTab } from '@/components/marketplace/MarketplaceTabs';
import {
  MarketplaceCategoryFilter,
  MARKETPLACE_CATEGORIES,
} from '@/components/marketplace/MarketplaceCategoryFilter';
import { MarketplaceSortSelect, MarketplaceSort } from '@/components/marketplace/MarketplaceSortSelect';
import { MarketplaceBundleCard } from '@/components/marketplace/MarketplaceBundleCard';
import { MarketplaceMcpCard } from '@/components/marketplace/MarketplaceMcpCard';
import { MarketplaceSkeleton } from '@/components/marketplace/MarketplaceSkeleton';
import { MarketplaceEmptyState } from '@/components/marketplace/MarketplaceEmptyState';
import { McpLogo } from '@/components/marketplace/McpLogo';
import {
  CliInjectionModal,
  type CliInjectionModalItem,
} from '@/components/ui/splice-registry-card';
import type { DbMarketplaceBundle, DbMarketplaceMcp } from '@splice-mcp/store';

type MarketplaceItem =
  | { kind: 'mcp'; data: DbMarketplaceMcp }
  | { kind: 'bundle'; data: DbMarketplaceBundle };

function CoworkMarketplaceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawTab = searchParams.get('tab');
  const VALID_TABS: MarketplaceTab[] = ['discover', 'trending', 'recent', 'categories'];
  const initialTab: MarketplaceTab =
    rawTab && VALID_TABS.includes(rawTab as MarketplaceTab)
      ? (rawTab as MarketplaceTab)
      : 'discover';
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('q') || '';
  const initialSort = (searchParams.get('sort') as MarketplaceSort) || 'popularity';

  const [activeTab, setActiveTab] = useState<MarketplaceTab>(initialTab);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortOption, setSortOption] = useState<MarketplaceSort>(initialSort);
  const [layoutMode, setLayoutMode] = useState<'bento' | 'uniform'>('bento');

  const [mcps, setMcps] = useState<DbMarketplaceMcp[]>([]);
  const [bundles, setBundles] = useState<DbMarketplaceBundle[]>([]);
  const [savedItemIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [modalItem, setModalItem] = useState<CliInjectionModalItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((label: string) => {
    setToast(`Copied ${label}`);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.set('category', selectedCategory);
      if (searchQuery) params.set('search', searchQuery);

      let currentSort = sortOption;
      if (activeTab === 'trending') currentSort = 'trending';
      if (activeTab === 'recent') currentSort = 'newest';
      params.set('sort', currentSort);

      const bundleRes = await fetch(`/api/marketplace/bundles?${params.toString()}`);
      if (!bundleRes.ok) {
        throw new Error('marketplace request failed');
      }

      const bundleData = await bundleRes.json();
      setMcps([]);
      setBundles(Array.isArray(bundleData?.bundles) ? bundleData.bundles : []);
    } catch (err) {
      console.error('Failed to load marketplace catalog:', err);
      setErrorMessage('Could not load the marketplace catalog. Please retry.');
      setMcps([]);
      setBundles([]);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, searchQuery, sortOption, activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleTabChange = (tab: MarketplaceTab) => {
    setActiveTab(tab);
    const params = new URLSearchParams(window.location.search);
    params.set('tab', tab);
    router.replace(`/cowork?${params.toString()}`, { scroll: false });
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(window.location.search);
    if (cat) params.set('category', cat);
    else params.delete('category');
    router.replace(`/cowork?${params.toString()}`, { scroll: false });
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setSortOption('popularity');
    setActiveTab('discover');
    router.replace('/cowork', { scroll: false });
  };

  const trendingScore = (saves: number, ratings: number, views: number) =>
    (saves || 0) * 3 + (ratings || 0) * 2 + (views || 0) * 0.1;

  const items = useMemo<MarketplaceItem[]>(() => {
    return bundles.map((data) => ({ kind: 'bundle', data }));
  }, [bundles]);

  const trendingItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const scoreA = trendingScore(a.data.savesCount, a.data.ratingCount, a.data.viewsCount);
      const scoreB = trendingScore(b.data.savesCount, b.data.ratingCount, b.data.viewsCount);
      return scoreB - scoreA;
    });
  }, [items]);

  const recentItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const timeA = a.data.createdAt ? new Date(a.data.createdAt).getTime() : 0;
      const timeB = b.data.createdAt ? new Date(b.data.createdAt).getTime() : 0;
      return timeB - timeA;
    });
  }, [items]);

  const categoryStats = useMemo(() => {
    const stats: Record<string, number> = {};
    MARKETPLACE_CATEGORIES.forEach((cat) => {
      if (cat !== 'All') stats[cat] = 0;
    });
    for (const item of items) {
      const category = item.data.category;
      if (category && stats[category] !== undefined) {
        stats[category] += 1;
      }
    }
    return stats;
  }, [items]);

  const renderGrid = (list: MarketplaceItem[]) => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {list.map((entry, idx) => {
        const isFeatured = layoutMode === 'bento' && idx === 0;

        if (entry.kind === 'bundle') {
          const bundle = entry.data;
          const bundleSlug = bundle.slug || bundle.id;
          const mcpsList = Array.isArray(bundle.mcps) ? bundle.mcps : [];
          return (
            <MarketplaceBundleCard
              key={`${bundle.id || 'bundle'}-${idx}`}
              bundle={bundle}
              featured={isFeatured}
              forceCompact={layoutMode === 'uniform'}
              isSavedInitial={savedItemIds.has(bundle.id)}
              onCopySuccess={(label) => showToast(label)}
              onCliInjection={() =>
                setModalItem({
                  name: bundle.title,
                  slug: bundleSlug,
                  metricLabel: `${mcpsList.length} MCP${mcpsList.length === 1 ? '' : 's'}`,
                  icon: (
                    <McpLogo
                      logoUrl={bundle.logoUrl}
                      slug={bundle.slug}
                      name={bundle.title}
                      className="h-4 w-4"
                      fallback={<Layers className="h-4 w-4 text-achromatic-ink" />}
                    />
                  ),
                  mode: 'run',
                })
              }
            />
          );
        }

        const mcp = entry.data;
        const manifest = mcp.manifest || {};
        const toolCount = Array.isArray(manifest.tools)
          ? manifest.tools.length
          : Array.isArray(manifest.capabilities?.tools)
            ? manifest.capabilities.tools.length
            : 0;
        return (
          <MarketplaceMcpCard
            key={`${mcp.id || 'mcp'}-${idx}`}
            mcp={mcp}
            featured={isFeatured}
            forceCompact={layoutMode === 'uniform'}
            isSavedInitial={savedItemIds.has(mcp.id)}
            onCopySuccess={(label) => showToast(label)}
            onCliInjection={() =>
              setModalItem({
                name: mcp.name,
                slug: mcp.slug,
                metricLabel: `${toolCount} tool${toolCount === 1 ? '' : 's'}`,
                icon: (
                  <McpLogo
                    logoUrl={mcp.logoUrl}
                    slug={mcp.slug}
                    name={mcp.name}
                    className="h-4 w-4"
                    iconClassName="h-4 w-4"
                  />
                ),
                mode: 'add',
              })
            }
          />
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
        {/* Minimal Vercel Geist Header */}
        <MarketplaceHeader totalMcps={mcps.length} totalBundles={bundles.length} />

        {/* Toolbar: Tabs + Search + Sort + Layout Switcher */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <MarketplaceTabs
            activeTab={activeTab}
            onChange={handleTabChange}
            counts={{ bundles: bundles.length, mcps: mcps.length }}
          />

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex-1 sm:w-64 sm:flex-initial">
              <MarketplaceSearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearchSubmit={(q) => setSearchQuery(q)}
                placeholder="Filter bundles..."
              />
            </div>

            <MarketplaceSortSelect value={sortOption} onChange={setSortOption} />

            <div className="inline-flex h-8 items-center rounded-lg border border-achromatic-border bg-achromatic-surface p-0.5">
              {(['bento', 'uniform'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLayoutMode(mode)}
                  className={`relative h-full rounded-md px-2.5 font-mono text-[11px] capitalize transition-colors active:scale-[0.96] cursor-pointer ${
                    layoutMode === mode
                      ? 'text-achromatic-ink'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  {layoutMode === mode && (
                    <motion.span
                      layoutId="cowork-layout-active"
                      className="absolute inset-0 rounded-md bg-achromatic-elevated"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{mode}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4">
          <MarketplaceCategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {isLoading ? (
            <MarketplaceSkeleton count={6} />
          ) : errorMessage ? (
            <div className="rounded-2xl border border-dashed border-achromatic-border bg-achromatic-surface py-16 text-center">
              <p className="font-mono text-xs text-achromatic-muted">{errorMessage}</p>
              <button
                type="button"
                onClick={fetchData}
                className="mt-3 text-xs font-medium text-achromatic-ink underline underline-offset-4 hover:opacity-80 cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              {activeTab === 'discover' && (
                <div>
                  {items.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    renderGrid(items)
                  )}
                </div>
              )}

              {activeTab === 'trending' && (
                <div>
                  {trendingItems.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    renderGrid(trendingItems)
                  )}
                </div>
              )}

              {activeTab === 'recent' && (
                <div>
                  {recentItems.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    renderGrid(recentItems)
                  )}
                </div>
              )}

              {activeTab === 'categories' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((cat) => {
                    const count = categoryStats[cat] || 0;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          handleCategorySelect(cat);
                          handleTabChange('discover');
                        }}
                        className="group rounded-2xl border border-achromatic-border bg-achromatic-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-achromatic-ink/25 active:scale-[0.98] flex flex-col justify-between min-h-[124px] cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <h3 className="font-sans text-[15px] font-medium text-achromatic-ink">
                              {cat}
                            </h3>
                            <ArrowRight className="h-3.5 w-3.5 text-achromatic-muted transition-transform group-hover:translate-x-0.5 group-hover:text-achromatic-ink" />
                          </div>
                          <p className="text-[13px] text-achromatic-muted">
                            Bundles and MCP servers for {cat.toLowerCase()}.
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-achromatic-border flex items-center justify-between font-mono text-[11px] text-achromatic-muted">
                          <span>
                            <strong className="text-achromatic-ink tabular-nums">{count}</strong>{' '}
                            {count === 1 ? 'bundle' : 'bundles'}
                          </span>
                          <span className="group-hover:text-achromatic-ink transition-colors">
                            Explore &rarr;
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* CLI Injection Modal */}
      <CliInjectionModal
        item={modalItem}
        onClose={() => setModalItem(null)}
        onCopySuccess={(label) => showToast(label)}
      />

      {/* Minimal Bottom Toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 py-2 font-mono text-[11.5px] text-achromatic-ink shadow-lg">
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>{toast}</span>
        </div>
      </div>
    </div>
  );
}

export default function CoworkMarketplacePage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-achromatic-bg text-achromatic-ink mx-auto max-w-7xl px-6 py-10">
          <MarketplaceSkeleton count={6} />
        </div>
      }
    >
      <CoworkMarketplaceContent />
    </React.Suspense>
  );
}
