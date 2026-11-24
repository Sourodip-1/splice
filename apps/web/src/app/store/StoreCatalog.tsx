'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { MandapaPlinthCard } from '@/components/MandapaPlinthCard';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';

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

export default function StoreCatalog({
  bundles,
  communityMcps = [],
}: {
  bundles: SpliceBundle[];
  communityMcps?: CommunityMcp[];
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'splices' | 'community'>('all');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [displayLimit, setDisplayLimit] = useState<number>(48);
  const [selectedItem, setSelectedItem] = useState<DetailItem | null>(null);
  const [rawModeCards, setRawModeCards] = useState<Record<string, boolean>>({});

  // Dynamic curated category chips
  const categories = React.useMemo(() => {
    return [
      'All',
      'Developer Tools',
      'Payments & Finance',
      'Database & Storage',
      'Cloud & DevOps',
      'Communication',
      'AI & Automation',
      'Productivity',
      'Security & Auth',
    ];
  }, []);

  const handleTabChange = (tab: 'all' | 'splices' | 'community') => {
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

  // Sort famous/popular CLIs first
  const sortedBundles = React.useMemo(() => {
    return [...bundles].sort((a, b) => {
      const scoreA = getPopularityScore(a.name, a.title);
      const scoreB = getPopularityScore(b.name, b.title);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.name.localeCompare(b.name);
    });
  }, [bundles]);

  const sortedCommunity = React.useMemo(() => {
    return [...communityMcps].sort((a, b) => {
      const scoreA = getPopularityScore(a.slug, a.title);
      const scoreB = getPopularityScore(b.slug, b.title);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.slug.localeCompare(b.slug);
    });
  }, [communityMcps]);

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

  const totalVisible =
    (activeTab === 'all' || activeTab === 'splices' ? filteredSplices.length : 0) +
    (activeTab === 'all' || activeTab === 'community' ? filteredCommunity.length : 0);

  const displayedSplices = (activeTab === 'all' || activeTab === 'splices')
    ? filteredSplices.slice(0, displayLimit)
    : [];

  const remainingLimit = Math.max(0, displayLimit - displayedSplices.length);
  const displayedCommunity = (activeTab === 'all' || activeTab === 'community')
    ? (activeTab === 'community' ? filteredCommunity.slice(0, displayLimit) : filteredCommunity.slice(0, remainingLimit))
    : [];

  return (
    <div className="space-y-6">
      {/* Top Controls: Smooth Animated Tab Switcher & Search Spotlight */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-2">
        {/* Tab Switcher with smooth sliding motion */}
        <div className="relative inline-flex items-center gap-1 rounded-xl border border-[#E5DFD5] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] p-1.5 shadow-xs self-start">
          {[
            { id: 'all', label: 'All Servers', count: bundles.length + communityMcps.length },
            { id: 'splices', label: 'Thin Splices', count: bundles.length },
            { id: 'community', label: 'Community', count: communityMcps.length },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id as 'all' | 'splices' | 'community')}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg flex items-center gap-2 transition-colors cursor-pointer select-none ${
                  isActive
                    ? 'text-[#141413] dark:text-[#F5F5F4] font-semibold'
                    : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 rounded-lg bg-[#F5F5F4] dark:bg-[#1C1C1A] border border-[#E5DFD5] dark:border-[#2A2A2A] shadow-xs"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                  />
                )}
                <span
                  className={`relative z-10 h-1.5 w-1.5 rotate-45 shrink-0 transition-opacity ${
                    isActive ? 'bg-[#EA580C] opacity-100' : 'bg-transparent opacity-0'
                  }`}
                />
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                <span className="relative z-10 text-[10px] opacity-75 font-mono">({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Search Spotlight — Synced to Crisp Ivory / Obsidian Dark (#EA580C) */}
        <div className="relative w-full md:w-96">
          <div className="relative flex items-center rounded-xl border border-[#E5DFD5] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] px-3.5 py-2 text-[#141413] dark:text-[#F5F5F4] shadow-xs focus-within:border-[#EA580C] focus-within:ring-1 focus-within:ring-[#EA580C]/20 transition-all">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#EA580C] shrink-0 mr-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search ${bundles.length + communityMcps.length}+ MCP servers...`}
              className="w-full bg-transparent text-xs font-mono text-[#141413] dark:text-[#F5F5F4] placeholder:text-[#57554F] dark:placeholder:text-[#A1A1AA] focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-1 text-xs text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] transition-colors"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex items-center font-mono text-[10px] text-[#57554F] dark:text-[#A1A1AA]">
                <span className="border border-[#E5DFD5] dark:border-[#222222] px-1.5 py-0.5 rounded-xs bg-[#FAF9F6] dark:bg-[#1A1A1A]">/</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Matrix: Single-line 1-row chips (Always visible across all tabs) */}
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

      {/* Grid of Results — High-craft Rounded Cards with Famous Tools First */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. Thin Splices (Native Code Mode) */}
        {(activeTab === 'all' || activeTab === 'splices') &&
          displayedSplices.map((bundle) => (
            <MandapaPlinthCard
              key={`splice-${bundle.name}`}
              id={`splice-${bundle.name}`}
              title={bundle.title}
              slug={`/${bundle.name}`}
              savings={`${bundle.metrics.reductionPercent}% saved`}
              description={bundle.description || `Autonomously compiled Splice Code Mode MCP for ${bundle.title}.`}
              cli={`npx @postpipe/splice serve ${bundle.name}`}
              category={getBundleCategory(bundle)}
              onInspect={() => setSelectedItem({ type: 'splice', data: bundle })}
            />
          ))}

        {/* 2. Community MCPs (Universal Code Mode Wrapped) */}
        {(activeTab === 'all' || activeTab === 'community') &&
          displayedCommunity.map((mcp) => {
            const isRawMode = !!rawModeCards[mcp.slug];
            const rawCmd = mcp.installCmd || `npx -y ${mcp.slug}`;
            const codeModeCmd = `npx @postpipe/splice wrap ${rawCmd}`;
            const displayedCmd = isRawMode ? rawCmd : codeModeCmd;

            return (
              <MandapaPlinthCard
                key={`comm-${mcp.slug}`}
                id={`comm-${mcp.slug}`}
                title={mcp.title}
                slug={`@${mcp.slug}`}
                savings={isRawMode ? undefined : '97.6% saved'}
                description={mcp.description || 'Community Model Context Protocol server.'}
                cli={displayedCmd}
                githubUrl={mcp.githubUrl}
                category={mcp.category}
                isCommunity={true}
                isRawMode={isRawMode}
                onToggleMode={(e) => toggleRawMode(mcp.slug, e)}
                onInspect={() => setSelectedItem({ type: 'community', data: mcp })}
              />
            );
          })}
      </div>

      {/* Empty State */}
      {totalVisible === 0 && (
        <div className="text-center py-16 border border-dashed border-[#E5DFD5] dark:border-[#262626] rounded-2xl p-8">
          <p className="font-mono text-sm text-[#57554F] dark:text-[#A1A1AA]">
            No MCP servers found matching &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => { setSearch(''); setActiveCategory('All'); }}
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

      {/* Centered Modal Card (Blurred Backdrop) */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
