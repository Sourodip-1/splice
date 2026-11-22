'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink, Globe, Zap, Info, FileText, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { YantraSearchReticle } from '@/components/svg/IndianIcons';
import { MandapaPlinthCard } from '@/components/MandapaPlinthCard';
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
      {/* Indian Theme Tab Switcher & Unique Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4">
        {/* Mandapa Toran Tab Switcher */}
        <div className="relative inline-flex items-center gap-1.5 p-1 rounded-sm border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#0B0B0B] shadow-sm self-start">
          {/* Subtle Toran Accent Line */}
          <div className="pointer-events-none absolute -top-[1px] left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#F05A28]/50 to-transparent" />

          {/* All Servers Tab */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, transition: rubberySpring }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleTabChange('all')}
            className={`relative px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 rounded-sm ${
              activeTab === 'all'
                ? 'bg-[#1A1816] dark:bg-[#1E1E1E] text-white dark:text-[#FAF9F6] font-bold shadow-sm'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-[#FAF9F6] hover:bg-[#F05A28]/5'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'all' ? 'bg-[#F05A28]' : 'bg-transparent border border-zinc-400'}`} />
            <span>All Servers</span>
            <span className="text-[10px] opacity-75 font-mono">({bundles.length + communityMcps.length})</span>
          </motion.button>

          {/* Thin Splices Tab */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, transition: rubberySpring }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleTabChange('splices')}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 rounded-sm ${
              activeTab === 'splices'
                ? 'bg-gradient-to-r from-[#D9531E] to-[#F05A28] text-white font-bold shadow-sm'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#F05A28] hover:bg-[#F05A28]/5'
            }`}
          >
            <Zap className={`h-3 w-3 ${activeTab === 'splices' ? 'text-white' : 'text-[#F05A28]'}`} />
            <span>Thin Splices</span>
            <span className="text-[10px] opacity-80 font-mono">({bundles.length})</span>
          </motion.button>

          {/* Community Wrapped Tab */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, transition: rubberySpring }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleTabChange('community')}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 rounded-sm ${
              activeTab === 'community'
                ? 'bg-[#1A1816] dark:bg-[#1E1E1E] text-white dark:text-[#FAF9F6] font-bold shadow-sm'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-[#FAF9F6] hover:bg-[#F05A28]/5'
            }`}
          >
            <Globe className={`h-3 w-3 ${activeTab === 'community' ? 'text-emerald-400' : 'text-emerald-600 dark:text-emerald-500'}`} />
            <span>Community</span>
            <span className="text-[10px] opacity-75 font-mono">({communityMcps.length})</span>
          </motion.button>
        </div>

        {/* Unique Indian Yantra Search Bar with Kolam Corners */}
        <motion.div
          whileFocus={{ scale: 1.01 }}
          className="relative w-full md:w-96 group"
        >
          {/* 4 Kolam corner brackets */}
          <span className="pointer-events-none absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#F05A28]/50 group-focus-within:border-[#F05A28] transition-colors" />
          <span className="pointer-events-none absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#F05A28]/50 group-focus-within:border-[#F05A28] transition-colors" />
          <span className="pointer-events-none absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#F05A28]/50 group-focus-within:border-[#F05A28] transition-colors" />
          <span className="pointer-events-none absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#F05A28]/50 group-focus-within:border-[#F05A28] transition-colors" />

          <div className="relative flex items-center border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#0B0B0B] group-focus-within:border-[#F05A28] group-focus-within:ring-2 group-focus-within:ring-[#F05A28]/15 transition-all shadow-sm">
            <div className="pl-3.5 pr-2 text-[#F05A28] shrink-0">
              <YantraSearchReticle className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search ${bundles.length + communityMcps.length}+ MCP servers...`}
              className="w-full bg-transparent py-2.5 text-xs font-mono text-zinc-900 dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-[#71717A] focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-3 text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="pr-3 flex items-center gap-1 font-mono text-[10px] text-zinc-400 dark:text-[#71717A]">
                <span className="border border-[#E5DFD5] dark:border-[#222222] px-1.5 py-0.5 rounded-sm bg-white dark:bg-[#161616]">/</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Unique Indian Category Filter Matrix */}
      {activeTab !== 'splices' && (
        <div className="relative">
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  variants={filterChipVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => handleCategoryChange(cat)}
                  className={`group relative px-3 py-1.5 text-[11px] font-mono whitespace-nowrap transition-colors duration-200 border rounded-sm ${
                    isActive
                      ? 'border-[#F05A28] bg-[#F05A28]/10 text-[#F05A28] font-bold shadow-sm'
                      : 'border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6]/80 dark:bg-[#0B0B0B]/80 text-zinc-600 dark:text-[#A1A1AA] hover:text-[#F05A28] hover:border-[#F05A28]/40'
                  }`}
                >
                  {/* Active saffron corner marker */}
                  {isActive && (
                    <span className="absolute -top-[2px] -right-[2px] w-1.5 h-1.5 bg-[#F05A28] rounded-full" />
                  )}
                  <span className="flex items-center gap-1.5">
                    <span className={`text-[9px] ${isActive ? 'text-[#F05A28]' : 'text-zinc-400 dark:text-zinc-600 group-hover:text-[#F05A28]'}`}>
                      ◆
                    </span>
                    <span>{cat}</span>
                  </span>
                </motion.button>
              );
            })}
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
          <motion.button
            whileHover={{ scale: 1.05, y: -2, transition: rubberySpring }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="w-full sm:w-auto px-6 py-2.5 border border-[#F05A28] bg-[#F05A28] hover:bg-[#D9531E] text-white text-xs font-mono font-bold transition shadow-sm"
          >
            Load More (+48)
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2, transition: rubberySpring }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setDisplayLimit(99999)}
            className="w-full sm:w-auto px-5 py-2.5 border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-muted hover:text-achromatic-ink text-xs font-mono transition"
          >
            Show All ({totalVisible})
          </motion.button>
        </div>
      )}

      {/* Detail Slide-Over Drawer */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
