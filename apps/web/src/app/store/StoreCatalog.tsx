'use client';

import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { X, Compass, TrendingUp, Clock, Layers, Cpu, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { MandapaPlinthCard } from '@/components/MandapaPlinthCard';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import { DynamicBentoGrid, type BentoSignal } from '@/components/bento/DynamicBentoGrid';

export type StoreTab = 'discover' | 'trending' | 'recent' | 'splices' | 'community';

// Curated Popularity Priorities: Famous/useful services appear first
const FAMOUS_PRIORITY: Record<string, number> = {
  stripe: 100,
  github: 99,
  slack: 98,
  neon: 97,
  postgres: 96,
  docker: 95,
  supabase: 94,
  linear: 93,
  notion: 92,
  twilio: 91,
  resend: 90,
  sentry: 89,
  spotify: 88,
  digitalocean: 87,
  brave: 86,
  'brave-search': 86,
  puppeteer: 85,
  filesystem: 84,
  fetch: 83,
  memory: 82,
  gitlab: 81,
  bitbucket: 80,
  atlassian: 79,
  'atlassian-com': 79,
  asana: 78,
  cloudflare: 77,
  sendgrid: 76,
  zoom: 75,
  postman: 74,
  netlify: 73,
  amazonaws: 72,
  'amazonaws-com': 72,
  azure: 71,
  'azure-com': 71,
  apple: 70,
  adobe: 69,
  '1password': 68,
  '1password-com': 67,
};

function getPopularityScore(slug: string, title: string = ''): number {
  const clean = slug.toLowerCase().replace(/^[@/]/, '');
  const t = title.toLowerCase();
  for (const [key, score] of Object.entries(FAMOUS_PRIORITY)) {
    if (clean === key || clean.startsWith(`${key}-`) || clean.endsWith(`-${key}`) || clean.includes(key)) {
      return score;
    }
    if (t.includes(key)) {
      return score - 1;
    }
  }
  return 0;
}

function getBundleCategory(b: SpliceBundle): string {
  const text = `${b.name} ${b.title} ${b.description || ''}`.toLowerCase();
  if (text.includes('stripe') || text.includes('payment') || text.includes('billing') || text.includes('finance') || text.includes('adyen') || text.includes('bank')) return 'Payments & Finance';
  if (text.includes('github') || text.includes('gitlab') || text.includes('git') || text.includes('docker') || text.includes('developer') || text.includes('cli') || text.includes('postman') || text.includes('api')) return 'Developer Tools';
  if (text.includes('slack') || text.includes('twilio') || text.includes('resend') || text.includes('mail') || text.includes('sms') || text.includes('chat') || text.includes('message')) return 'Communication';
  if (text.includes('cloud') || text.includes('aws') || text.includes('azure') || text.includes('digitalocean') || text.includes('server') || text.includes('deploy') || text.includes('devops')) return 'Cloud & DevOps';
  if (text.includes('database') || text.includes('sql') || text.includes('postgres') || text.includes('neon') || text.includes('storage') || text.includes('data')) return 'Database & Storage';
  if (text.includes('ai') || text.includes('model') || text.includes('bot') || text.includes('automation') || text.includes('agent')) return 'AI & Automation';
  if (text.includes('asana') || text.includes('jira') || text.includes('atlassian') || text.includes('task') || text.includes('project') || text.includes('notion')) return 'Productivity';
  if (text.includes('auth') || text.includes('security') || text.includes('pass') || text.includes('key')) return 'Security & Auth';
  return 'Ecosystem';
}

type StoreGridItem =
  | { kind: 'splice'; data: SpliceBundle }
  | { kind: 'community'; data: CommunityMcp };

export default function StoreCatalog({
  bundles,
  communityMcps = [],
}: {
  bundles: SpliceBundle[];
  communityMcps?: CommunityMcp[];
}) {
  const [activeTab, setActiveTab] = useState<StoreTab>('discover');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [displayLimit, setDisplayLimit] = useState<number>(48);
  const [selectedItem, setSelectedItem] = useState<DetailItem | null>(null);
  const [rawModeCards, setRawModeCards] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories = useMemo(
    () => [
      'All',
      'Developer Tools',
      'Payments & Finance',
      'Database & Storage',
      'Cloud & DevOps',
      'Communication',
      'AI & Automation',
      'Productivity',
      'Security & Auth',
    ],
    []
  );

  const handleTabChange = (tab: StoreTab) => {
    setActiveTab(tab);
    setDisplayLimit(48);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setDisplayLimit(48);
  };

  const handleSearchChange = (q: string) => {
    setSearch(q);
    setDisplayLimit(48);
  };

  const toggleRawMode = (slug: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRawModeCards((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  // Sort famous/popular CLIs first for discover & trending, newest for recent
  const sortedBundles = useMemo(() => {
    if (activeTab === 'recent') {
      return [...bundles].reverse();
    }
    return [...bundles].sort((a, b) => {
      const scoreA = getPopularityScore(a.name, a.title);
      const scoreB = getPopularityScore(b.name, b.title);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.name.localeCompare(b.name);
    });
  }, [bundles, activeTab]);

  const sortedCommunity = useMemo(() => {
    if (activeTab === 'recent') {
      return [...communityMcps].sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });
    }
    return [...communityMcps].sort((a, b) => {
      const scoreA = getPopularityScore(a.slug, a.title);
      const scoreB = getPopularityScore(b.slug, b.title);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.slug.localeCompare(b.slug);
    });
  }, [communityMcps, activeTab]);

  // Filter thin splices
  const filteredSplices = sortedBundles.filter((b) => {
    const q = search.toLowerCase();
    const matchesSearch =
      b.name.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q) ||
      (b.description && b.description.toLowerCase().includes(q));
    const cat = getBundleCategory(b);
    const matchesCategory = activeCategory === 'All' || cat === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Filter community mcps
  const filteredCommunity = sortedCommunity.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      c.slug.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q));
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const isBoth = activeTab === 'discover' || activeTab === 'trending' || activeTab === 'recent';
  const totalVisible =
    (isBoth || activeTab === 'splices' ? filteredSplices.length : 0) +
    (isBoth || activeTab === 'community' ? filteredCommunity.length : 0);

  const displayedSplices = (isBoth || activeTab === 'splices')
    ? filteredSplices.slice(0, displayLimit)
    : [];

  const remainingLimit = Math.max(0, displayLimit - displayedSplices.length);
  const displayedCommunity = (isBoth || activeTab === 'community')
    ? (activeTab === 'community' ? filteredCommunity.slice(0, displayLimit) : filteredCommunity.slice(0, remainingLimit))
    : [];

  const storeGridItems = useMemo(() => {
    const items: StoreGridItem[] = [];
    if (isBoth || activeTab === 'splices') {
      for (const bundle of displayedSplices) {
        items.push({ kind: 'splice', data: bundle });
      }
    }
    if (isBoth || activeTab === 'community') {
      for (const mcp of displayedCommunity) {
        items.push({ kind: 'community', data: mcp });
      }
    }
    return items;
  }, [isBoth, activeTab, displayedSplices, displayedCommunity]);

  const getStoreBentoSignal = useCallback((entry: StoreGridItem): BentoSignal => {
    if (entry.kind === 'splice') {
      const b = entry.data;
      const endpointCount = b.metrics?.endpointCount ?? b.endpoints?.length ?? 0;
      const descLen = (b.description || '').length;
      const pop = getPopularityScore(b.name, b.title);
      return {
        key: `splice-${b.name}`,
        richness:
          pop * 0.65 +
          Math.min(endpointCount, 200) * 0.22 +
          Math.min(descLen, 220) * 0.14 +
          14,
        itemCount: endpointCount >= 40 ? 4 : endpointCount >= 10 ? 3 : 1,
        textLength: descLen,
        featuredEligible: pop >= 85 || endpointCount >= 25,
      };
    }

    const c = entry.data;
    const descLen = (c.description || '').length;
    const pop = getPopularityScore(c.slug, c.title);
    const stars = Math.min(c.stars || 0, 5000);
    return {
      key: `comm-${c.slug}`,
      richness: pop * 0.5 + stars / 90 + Math.min(descLen, 220) * 0.16 + (c.githubUrl ? 5 : 0),
      itemCount: stars >= 1000 ? 3 : 1,
      textLength: descLen,
      featuredEligible: pop >= 80 || stars >= 800,
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Controls: Smooth Animated Tab Switcher & Search Spotlight */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-2">
        <div className="relative inline-flex items-center gap-1 overflow-x-auto rounded-xl border border-[#D4CFC4] dark:border-[#262626] bg-white dark:bg-[#121212] p-1.5 shadow-xs self-start max-w-full no-scrollbar">
          {[
            { id: 'discover' as const, label: 'Discover', icon: Compass, count: bundles.length + communityMcps.length },
            { id: 'trending' as const, label: 'Trending', icon: TrendingUp },
            { id: 'recent' as const, label: 'Recently Added', icon: Clock },
            { id: 'splices' as const, label: 'Thin Splices', icon: Layers, count: bundles.length },
            { id: 'community' as const, label: 'Community', icon: Cpu, count: communityMcps.length },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative px-3.5 py-1.5 font-sans text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer select-none whitespace-nowrap ${
                  isActive
                    ? 'text-[#EA580C] font-semibold'
                    : 'text-[#3F3E39] dark:text-[#A1A1AA] hover:text-[#111110] dark:hover:text-[#F5F5F4]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicatorStore"
                    className="absolute inset-0 rounded-lg bg-[#F4F1EA] dark:bg-[#1C1C1A] border border-[#D4CFC4] dark:border-[#2A2A2A] shadow-xs"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                  />
                )}
                <Icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? 'text-[#EA580C]' : ''}`} />
                <span className="relative z-10">{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="relative z-10 text-[11px] opacity-75 tabular-nums">({tab.count})</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search Spotlight */}
        <div className="relative w-full md:w-96">
          <div className="relative flex items-center rounded-xl border border-[#D4CFC4] dark:border-[#262626] bg-white dark:bg-[#121212] px-3.5 py-2 text-[#111110] dark:text-[#F5F5F4] shadow-xs focus-within:border-[#EA580C] focus-within:ring-1 focus-within:ring-[#EA580C]/20 transition-all">
            <Search className="h-3.5 w-3.5 text-[#4A4843] dark:text-[#A1A1AA] shrink-0 mr-2.5" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search ${bundles.length + communityMcps.length}+ MCP servers...`}
              className="w-full bg-transparent font-sans text-xs text-[#111110] dark:text-[#F5F5F4] placeholder:text-[#4A4843] dark:placeholder:text-[#A1A1AA] focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-1 text-xs text-[#4A4843] dark:text-[#A1A1AA] hover:text-[#111110] dark:hover:text-[#F5F5F4] transition-colors"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex items-center font-mono text-[10px] text-[#4A4843] dark:text-[#A1A1AA]">
                <span className="border border-[#D4CFC4] dark:border-[#262626] px-1.5 py-0.5 rounded-xs bg-[#F4F1EA] dark:bg-[#1A1A1A]">
                  /
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Matrix */}
      <div className="relative">
        <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none whitespace-nowrap">
          {categories.map((cat) => (
            <BinduMorphButton
              key={cat}
              active={activeCategory === cat}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </BinduMorphButton>
          ))}
        </div>
      </div>

      {/* Dynamic Bento Grid of Results — Data-driven & screen-adaptive */}
      {storeGridItems.length > 0 && (
        <DynamicBentoGrid
          items={storeGridItems}
          getSignal={getStoreBentoSignal}
          renderItem={({ item: entry, variant }) => {
            if (entry.kind === 'splice') {
              const bundle = entry.data;
              const endpointsCount = bundle.metrics?.endpointCount ?? bundle.endpoints?.length ?? 0;
              const sampleTools = (bundle.endpoints || [])
                .slice(0, 5)
                .map((ep) => ep.id || `${ep.method.toUpperCase()} ${ep.path}`);

              return (
                <MandapaPlinthCard
                  id={`splice-${bundle.name}`}
                  title={bundle.title}
                  slug={`/${bundle.name}`}
                  description={
                    bundle.description ||
                    `Autonomously compiled Splice Code Mode MCP for ${bundle.title}.`
                  }
                  cli={`npx @postpipe/splice add ${bundle.name}`}
                  category={getBundleCategory(bundle)}
                  variant={variant}
                  endpointsCount={endpointsCount}
                  sampleTools={sampleTools}
                  onInspect={() => setSelectedItem({ type: 'splice', data: bundle })}
                />
              );
            }

            const mcp = entry.data;
            const isRawMode = !!rawModeCards[mcp.slug];
            const rawCmd = mcp.installCmd || `npx -y ${mcp.slug}`;
            const codeModeCmd = `npx @postpipe/splice wrap ${rawCmd}`;
            const displayedCmd = isRawMode ? rawCmd : codeModeCmd;

            return (
              <MandapaPlinthCard
                id={`comm-${mcp.slug}`}
                title={mcp.title}
                slug={`@${mcp.slug}`}
                description={mcp.description || 'Community Model Context Protocol server.'}
                cli={displayedCmd}
                githubUrl={mcp.githubUrl}
                category={mcp.category}
                variant={variant}
                isCommunity={true}
                isRawMode={isRawMode}
                onToggleMode={(e) => toggleRawMode(mcp.slug, e)}
                onInspect={() => setSelectedItem({ type: 'community', data: mcp })}
              />
            );
          }}
        />
      )}

      {/* Empty State */}
      {totalVisible === 0 && (
        <div className="text-center py-16 border border-dashed border-[#E5DFD5] dark:border-[#262626] rounded-2xl p-8">
          <p className="font-mono text-sm text-[#57554F] dark:text-[#A1A1AA]">
            No MCP servers found matching &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCategory('All');
            }}
            className="mt-3 text-xs font-mono text-[#EA580C] hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalVisible > displayLimit && (
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <LotusButton
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="btn-lotus-compact text-xs font-mono"
          >
            Load More (+48)
          </LotusButton>
          <BinduMorphButton onClick={() => setDisplayLimit(99999)}>
            Show All ({totalVisible})
          </BinduMorphButton>
        </div>
      )}

      {/* Detail Modal */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
