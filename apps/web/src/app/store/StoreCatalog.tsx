'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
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
      {/* Minimal Clean Tab Switcher & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-2">
        {/* Clean Typographic Tabs (No Icons) */}
        <div className="relative inline-flex items-center gap-1 p-1 rounded-sm border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#0B0B0B] shadow-xs self-start">
          {/* All Servers Tab */}
          <motion.button
            type="button"
            whileHover={{ y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabChange('all')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 rounded-sm ${
              activeTab === 'all'
                ? 'bg-[#1A1816] dark:bg-[#1E1E1E] text-white dark:text-[#FAF9F6] font-bold shadow-xs'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-[#FAF9F6] hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <span>All Servers</span>
            <span className="text-[10px] opacity-75 font-mono">({bundles.length + communityMcps.length})</span>
          </motion.button>

          {/* Thin Splices Tab */}
          <motion.button
            type="button"
            whileHover={{ y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabChange('splices')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 rounded-sm ${
              activeTab === 'splices'
                ? 'bg-[#D9531E] text-white font-bold shadow-xs'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#D9531E] hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <span>Thin Splices</span>
            <span className="text-[10px] opacity-80 font-mono">({bundles.length})</span>
          </motion.button>

          {/* Community Wrapped Tab */}
          <motion.button
            type="button"
            whileHover={{ y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabChange('community')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 rounded-sm ${
              activeTab === 'community'
                ? 'bg-[#1A1816] dark:bg-[#1E1E1E] text-white dark:text-[#FAF9F6] font-bold shadow-xs'
                : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-[#FAF9F6] hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <span>Community</span>
            <span className="text-[10px] opacity-75 font-mono">({communityMcps.length})</span>
          </motion.button>
        </div>

        {/* Minimal Clean Search Bar */}
        <div className="relative w-full md:w-80">
          <div className="relative flex items-center border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#0B0B0B] focus-within:border-saffron focus-within:ring-1 focus-within:ring-saffron/20 transition-all shadow-xs">
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search ${bundles.length + communityMcps.length}+ servers...`}
              className="w-full bg-transparent px-3 py-2 text-xs font-mono text-zinc-900 dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-[#71717A] focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-2.5 text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="pr-3 flex items-center font-mono text-[10px] text-zinc-400 dark:text-[#71717A]">
                <span className="border border-[#E5DFD5] dark:border-[#222222] px-1.5 py-0.5 rounded-xs bg-white dark:bg-[#161616]">/</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clean Category Filter Matrix (No decorative diamonds or dots) */}
      {activeTab !== 'splices' && (
        <div className="relative">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  variants={filterChipVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1 text-[11px] font-mono whitespace-nowrap transition-colors duration-150 border rounded-xs ${
                    isActive
                      ? 'border-saffron bg-saffron/10 text-saffron font-bold shadow-xs'
                      : 'border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#0B0B0B] text-zinc-600 dark:text-[#A1A1AA] hover:text-saffron hover:border-saffron/40'
                  }`}
                >
                  {cat}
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
            whileHover={{ y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="w-full sm:w-auto px-6 py-2.5 border border-[#F05A28] bg-[#F05A28] hover:bg-[#D9531E] text-white text-xs font-mono font-bold transition shadow-sm"
          >
            Load More (+48)
          </motion.button>
          <motion.button
            whileHover={{ y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.97 }}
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
