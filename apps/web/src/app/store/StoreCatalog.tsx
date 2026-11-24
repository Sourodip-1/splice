'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { MandapaPlinthCard } from '@/components/MandapaPlinthCard';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import { rubberySpring, bouncySpring, filterChipVariants, staggerContainerVariants } from '@/lib/animate-ui';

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
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [displayLimit, setDisplayLimit] = useState<number>(48);
  const [selectedItem, setSelectedItem] = useState<DetailItem | null>(null);

  // Track Code Mode vs Raw mode toggle per community card (default true: Code Mode)
  const [rawModeCards, setRawModeCards] = useState<Record<string, boolean>>({});

  // Dynamic top categories based on real data
  const categories = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of communityMcps) {
      if (c.category) {
        counts[c.category] = (counts[c.category] || 0) + 1;
      }
    }
    const top = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat)
      .slice(0, 10);
    return ['All', ...top];
  }, [communityMcps]);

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

  // Filter thin splices
  const filteredSplices = bundles.filter((b) => {
    const q = search.toLowerCase();
    const matchesSearch =
      b.name.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q) ||
      (b.description && b.description.toLowerCase().includes(q));
    return matchesSearch;
  });

  // Filter community mcps
  const filteredCommunity = communityMcps.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      c.slug.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q));
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (text: string, slug: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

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
    <div className="space-y-8">
      {/* Kala UI Tab Switcher & Search Spotlight */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-2">
        {/* Tab Switcher — Synced to Crisp Ivory (#FFFFFF/#E5E3DC) & Obsidian Dark (#121212/#222222) */}
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E3DC] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] p-1.5 shadow-xs self-start">
          {/* All Servers Tab */}
          <button
            type="button"
            onClick={() => handleTabChange('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#F5F5F4] dark:bg-[#1C1C1A] text-[#141413] dark:text-[#F5F5F4] font-semibold border border-[#E5E3DC] dark:border-[#2A2A2A] shadow-xs'
                : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] border border-transparent'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rotate-45 shrink-0 transition-opacity ${
                activeTab === 'all' ? 'bg-[#EA580C] opacity-100' : 'bg-transparent opacity-0'
              }`}
            />
            <span>All Servers</span>
            <span className="text-[10px] opacity-75 font-mono">({bundles.length + communityMcps.length})</span>
          </button>

          {/* Thin Splices Tab */}
          <button
            type="button"
            onClick={() => handleTabChange('splices')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'splices'
                ? 'bg-[#F5F5F4] dark:bg-[#1C1C1A] text-[#141413] dark:text-[#F5F5F4] font-semibold border border-[#E5E3DC] dark:border-[#2A2A2A] shadow-xs'
                : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] border border-transparent'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rotate-45 shrink-0 transition-opacity ${
                activeTab === 'splices' ? 'bg-[#EA580C] opacity-100' : 'bg-transparent opacity-0'
              }`}
            />
            <span>Thin Splices</span>
            <span className="text-[10px] opacity-80 font-mono">({bundles.length})</span>
          </button>

          {/* Community Wrapped Tab */}
          <button
            type="button"
            onClick={() => handleTabChange('community')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'community'
                ? 'bg-[#F5F5F4] dark:bg-[#1C1C1A] text-[#141413] dark:text-[#F5F5F4] font-semibold border border-[#E5E3DC] dark:border-[#2A2A2A] shadow-xs'
                : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] border border-transparent'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rotate-45 shrink-0 transition-opacity ${
                activeTab === 'community' ? 'bg-[#EA580C] opacity-100' : 'bg-transparent opacity-0'
              }`}
            />
            <span>Community</span>
            <span className="text-[10px] opacity-75 font-mono">({communityMcps.length})</span>
          </button>
        </div>

        {/* Search Spotlight — Synced to Crisp Ivory / Obsidian Dark (#EA580C) */}
        <div className="relative w-full md:w-96">
          <div className="relative flex items-center rounded-lg border border-[#E5E3DC] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] px-3.5 py-2 text-[#141413] dark:text-[#F5F5F4] shadow-xs focus-within:border-[#EA580C] focus-within:ring-1 focus-within:ring-[#EA580C]/20 transition-all">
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
                <span className="border border-[#E5E3DC] dark:border-[#222222] px-1.5 py-0.5 rounded-xs bg-[#FAF9F6] dark:bg-[#1A1A1A]">/</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Matrix using BinduMorphButton */}
      {activeTab !== 'splices' && (
        <div className="relative">
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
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
      )}

      {/* Grid of Results — Rendered as MandapaPlinthCards with Staggered Entrance */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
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
              endpoints={bundle.endpoints.length}
              tokens={`${bundle.metrics.spliceMcpTokens} tokens`}
              cli={`npx @postpipe/splice serve ${bundle.name}`}
              sandboxHref={`/playground?splice=${bundle.name}`}
              onInspect={() => setSelectedItem({ type: 'splice', data: bundle })}
              onCopyCli={(e) => handleCopy(`npx @postpipe/splice serve ${bundle.name}`, bundle.name, e)}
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
                endpoints={mcp.category || 'Ecosystem'}
                tokens={isRawMode ? '~16,000 tokens' : '380 tokens'}
                cli={displayedCmd}
                githubUrl={mcp.githubUrl}
                category={mcp.category}
                isCommunity={true}
                isRawMode={isRawMode}
                onToggleMode={(e) => toggleRawMode(mcp.slug, e)}
                onInspect={() => setSelectedItem({ type: 'community', data: mcp })}
                onCopyCli={(e) => handleCopy(displayedCmd, mcp.slug, e)}
              />
            );
          })}
      </motion.div>

      {/* Pagination Controls */}
      {totalVisible > displayLimit && (
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <LotusButton
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="btn-lotus-compact text-xs font-mono font-bold"
          >
            Load More (+48)
          </LotusButton>
          <BinduMorphButton onClick={() => setDisplayLimit(99999)}>
            Show All ({totalVisible})
          </BinduMorphButton>
        </div>
      )}

      {/* Detail Slide-Over Drawer */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
