'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { MarketplaceHeader } from '@/components/marketplace/MarketplaceHeader';
import { MarketplaceSearchBar } from '@/components/marketplace/MarketplaceSearchBar';
import { MarketplaceTabs, MarketplaceTab } from '@/components/marketplace/MarketplaceTabs';
import { MarketplaceCategoryFilter, MARKETPLACE_CATEGORIES } from '@/components/marketplace/MarketplaceCategoryFilter';
import { MarketplaceSortSelect, MarketplaceSort } from '@/components/marketplace/MarketplaceSortSelect';
import { MarketplaceBundleCard } from '@/components/marketplace/MarketplaceBundleCard';
import { MarketplaceSkeleton } from '@/components/marketplace/MarketplaceSkeleton';
import { MarketplaceEmptyState } from '@/components/marketplace/MarketplaceEmptyState';
import { DynamicBentoGrid, type BentoSignal } from '@/components/bento/DynamicBentoGrid';
import { Layers, Grid, ArrowRight, TrendingUp, Clock } from 'lucide-react';
import type { DbMarketplaceBundle } from '@postpipe/splice-store';

function CoworkMarketplaceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL state sync (validate against supported tabs so legacy ?tab=bundles falls back to 'discover')
  const rawTab = searchParams.get('tab');
  const VALID_TABS: MarketplaceTab[] = ['discover', 'trending', 'recent', 'categories'];
  const initialTab: MarketplaceTab =
    rawTab && VALID_TABS.includes(rawTab as MarketplaceTab) ? (rawTab as MarketplaceTab) : 'discover';
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('q') || '';
  const initialSort = (searchParams.get('sort') as MarketplaceSort) || 'popularity';

  const [activeTab, setActiveTab] = useState<MarketplaceTab>(initialTab);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortOption, setSortOption] = useState<MarketplaceSort>(initialSort);

  // Data states
  const [bundles, setBundles] = useState<DbMarketplaceBundle[]>([]);
  const [savedItemIds, setSavedItemIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch bundles catalog
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const bundleParams = new URLSearchParams();

      if (selectedCategory) {
        bundleParams.set('category', selectedCategory);
      }
      if (searchQuery) {
        bundleParams.set('search', searchQuery);
      }

      let currentSort = sortOption;
      if (activeTab === 'trending') currentSort = 'trending';
      if (activeTab === 'recent') currentSort = 'newest';

      bundleParams.set('sort', currentSort);

      const res = await fetch(`/api/marketplace/bundles?${bundleParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setBundles(data.bundles || []);
      }
    } catch (err) {
      console.error('Failed to load bundles catalog:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, searchQuery, sortOption, activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Tab switch handler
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

  // Trending bundles
  const trendingBundles = useMemo(() => {
    return [...bundles].sort((a, b) => {
      const scoreA = (a.savesCount || 0) * 3 + (a.ratingCount || 0) * 2 + (a.viewsCount || 0) * 0.1;
      const scoreB = (b.savesCount || 0) * 3 + (b.ratingCount || 0) * 2 + (b.viewsCount || 0) * 0.1;
      return scoreB - scoreA;
    });
  }, [bundles]);

  // Recent bundles
  const recentBundles = useMemo(() => {
    return [...bundles].sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeB - timeA;
    });
  }, [bundles]);

  // Category counts
  const categoryStats = useMemo(() => {
    const stats: Record<string, number> = {};
    MARKETPLACE_CATEGORIES.forEach((cat) => {
      if (cat !== 'All') stats[cat] = 0;
    });
    bundles.forEach((b) => {
      if (b.category && stats[b.category] !== undefined) {
        stats[b.category] += 1;
      }
    });
    return stats;
  }, [bundles]);

  const getBundleBentoSignal = useCallback((bundle: DbMarketplaceBundle): BentoSignal => {
    const mcpCount = Array.isArray(bundle.mcps) ? bundle.mcps.length : 0;
    const descLen = (bundle.shortDescription || bundle.description || '').length;
    const useCaseCount = Array.isArray(bundle.exampleUseCases) ? bundle.exampleUseCases.length : 0;
    const engagement =
      (bundle.savesCount || 0) * 0.1 +
      (bundle.viewsCount || 0) * 0.05 +
      (bundle.ratingCount || 0) * 0.5;
    return {
      key: bundle.id,
      richness:
        mcpCount * 12 +
        Math.min(descLen, 200) * 0.2 +
        useCaseCount * 5 +
        Math.min(engagement, 40),
      itemCount: mcpCount,
      textLength: descLen,
      featuredEligible: mcpCount >= 4 || engagement >= 15,
    };
  }, []);

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink selection:bg-saffron/20 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Marketplace Header */}
        <MarketplaceHeader totalBundles={bundles.length} />

        {/* Global Search and Filter Bar */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <MarketplaceSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearchSubmit={(q) => setSearchQuery(q)}
          />

          <div className="flex items-center gap-3 self-end md:self-auto">
            <MarketplaceSortSelect value={sortOption} onChange={setSortOption} />
          </div>
        </div>

        {/* Category Filter Matrix */}
        <div className="mt-4">
          <MarketplaceCategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6">
          <MarketplaceTabs
            activeTab={activeTab}
            onChange={handleTabChange}
            counts={{ bundles: bundles.length }}
          />
        </div>

        {/* Tab Content Display */}
        <div className="mt-8">
          {isLoading ? (
            <MarketplaceSkeleton count={6} />
          ) : (
            <>
              {/* DISCOVER TAB */}
              {activeTab === 'discover' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-sans text-xs font-medium text-achromatic-muted">
                      Showing <strong className="text-achromatic-ink tabular-nums">{bundles.length}</strong> multi-tool bundles
                    </p>
                  </div>

                  {bundles.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    <DynamicBentoGrid
                      items={bundles}
                      getSignal={getBundleBentoSignal}
                      renderItem={({ item: bundle, variant }) => (
                        <MarketplaceBundleCard
                          bundle={bundle}
                          variant={variant}
                          isSavedInitial={savedItemIds.has(bundle.id)}
                        />
                      )}
                    />
                  )}
                </div>
              )}

              {/* TRENDING TAB */}
              {activeTab === 'trending' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-mono text-achromatic-muted">
                      Ranked by saves, ratings, and usage across IDE environments
                    </p>
                  </div>

                  {trendingBundles.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    <DynamicBentoGrid
                      items={trendingBundles}
                      getSignal={getBundleBentoSignal}
                      renderItem={({ item: bundle, variant }) => (
                        <MarketplaceBundleCard
                          bundle={bundle}
                          variant={variant}
                          isSavedInitial={savedItemIds.has(bundle.id)}
                        />
                      )}
                    />
                  )}
                </div>
              )}

              {/* RECENTLY ADDED TAB */}
              {activeTab === 'recent' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-mono text-achromatic-muted">
                      Latest published multi-tool ecosystems
                    </p>
                  </div>

                  {recentBundles.length === 0 ? (
                    <MarketplaceEmptyState
                      query={searchQuery}
                      category={selectedCategory}
                      onReset={handleResetFilters}
                    />
                  ) : (
                    <DynamicBentoGrid
                      items={recentBundles}
                      getSignal={getBundleBentoSignal}
                      renderItem={({ item: bundle, variant }) => (
                        <MarketplaceBundleCard
                          bundle={bundle}
                          variant={variant}
                          isSavedInitial={savedItemIds.has(bundle.id)}
                        />
                      )}
                    />
                  )}
                </div>
              )}

              {/* CATEGORIES TAB */}
              {activeTab === 'categories' && (
                <div>
                  <div className="mb-6">
                    <h2 className="font-editorial text-2xl font-normal text-achromatic-ink tracking-tight">
                      Browse by Category
                    </h2>
                    <p className="font-sans text-xs text-achromatic-muted mt-1">
                      Explore multi-tool MCP ecosystems curated for engineering domains.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((cat) => {
                      const count = categoryStats[cat] || 0;
                      return (
                        <div
                          key={cat}
                          onClick={() => {
                            handleCategorySelect(cat);
                            handleTabChange('discover');
                          }}
                          className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface hover:border-saffron/50 transition cursor-pointer group flex flex-col justify-between min-h-[120px]"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <h3 className="font-mono text-sm font-bold text-achromatic-ink group-hover:text-saffron transition">
                                {cat}
                              </h3>
                              <ArrowRight className="w-4 h-4 text-achromatic-muted group-hover:text-saffron transition transform group-hover:translate-x-1" />
                            </div>
                            <p className="font-sans text-xs text-achromatic-muted">
                              Multi-tool bundles for {cat.toLowerCase()}.
                            </p>
                          </div>

                          <div className="pt-3 mt-3 border-t border-achromatic-border flex items-center justify-between text-xs font-mono text-achromatic-muted">
                            <span className="flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5 text-saffron" />
                              <strong className="text-achromatic-ink">{count}</strong> Bundles
                            </span>
                            <span className="text-[11px] text-saffron group-hover:underline">
                              Explore &rarr;
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CoworkMarketplacePage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-achromatic-bg text-achromatic-ink max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <MarketplaceSkeleton count={6} />
        </div>
      }
    >
      <CoworkMarketplaceContent />
    </React.Suspense>
  );
}
