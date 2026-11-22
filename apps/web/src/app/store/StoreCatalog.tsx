'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink, Globe, Zap, Info } from 'lucide-react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { YantraSearchReticle } from '@/components/svg/IndianIcons';

const LOGO_MAP: Record<string, string> = {
  stripe: '💳',
  github: '🐙',
  slack: '💬',
  resend: '📧',
  httpbin: '⚡',
  spotify: '🎵',
  digitalocean: '🌊',
  gitlab: '🦊',
  sendgrid: '📬',
  box: '📦',
  bitbucket: '🪣',
  netlify: '🌐',
  postman: '🚀',
  twilio: '📞',
  zoom: '📹',
  vimeo: '🎬',
  docker: '🐳',
  asana: '📋',
  ably: '📡',
  adyen: '💎',
  '1password': '🔐',
  neon: '🐘',
  obsidian: '📓',
  snowflake: '❄️',
  kubernetes: '☸️',
  firecrawl: '🔥',
  cloudflare: '☁️',
  vercel: '▲',
  browserbase: '🌐',
  figma: '🎨',
  google: '🔍',
  mysql: '🐬',
  postgres: '🐘',
  sqlite: '🪶',
};

function getLogo(name: string): string {
  const clean = name.toLowerCase();
  for (const [key, emoji] of Object.entries(LOGO_MAP)) {
    if (clean.includes(key)) return emoji;
  }
  return '📦';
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
      {/* Search Bar & Type Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4">
        {/* Tabs */}
        <div className="flex items-center gap-1 border border-achromatic-border p-1 bg-achromatic-surface self-start">
          <button
            onClick={() => handleTabChange('all')}
            className={`px-3 py-1.5 text-xs font-mono transition ${
              activeTab === 'all'
                ? 'bg-achromatic-ink text-achromatic-bg font-bold'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            All Servers ({bundles.length + communityMcps.length})
          </button>
          <button
            onClick={() => handleTabChange('splices')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono transition ${
              activeTab === 'splices'
                ? 'bg-saffron text-white font-bold'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>⚡ Thin Splices ({bundles.length})</span>
          </button>
          <button
            onClick={() => handleTabChange('community')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono transition ${
              activeTab === 'community'
                ? 'bg-achromatic-ink text-achromatic-bg font-bold'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            <Globe className="h-3 w-3" />
            <span>🌐 Community Wrapped ({communityMcps.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-96">
          <div className="absolute left-3.5 top-3 text-achromatic-muted pointer-events-none">
            <YantraSearchReticle className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={`Search ${bundles.length + communityMcps.length}+ MCP servers...`}
            className="w-full border border-achromatic-border bg-achromatic-surface pl-10 pr-4 py-2 text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:border-achromatic-ink focus:outline-none"
          />
        </div>
      </div>

      {/* Category Chips */}
      {activeTab !== 'splices' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-1 text-[11px] font-mono whitespace-nowrap transition border ${
                activeCategory === cat
                  ? 'border-saffron bg-saffron/10 text-saffron font-bold'
                  : 'border-achromatic-border bg-achromatic-surface text-achromatic-muted hover:text-achromatic-ink hover:border-achromatic-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid of Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. Thin Splices (Native Code Mode) */}
        {(activeTab === 'all' || activeTab === 'splices') &&
          displayedSplices.map((bundle) => {
            const logo = getLogo(bundle.name);
            const isCopied = copiedSlug === bundle.name;

            return (
              <div
                key={`splice-${bundle.name}`}
                onClick={() => setSelectedItem({ type: 'splice', data: bundle })}
                className="flat-card p-5 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl p-1.5 border border-achromatic-border bg-achromatic-elevated">{logo}</span>
                      <div>
                        <h2 className="font-sans font-bold text-achromatic-ink text-base leading-tight group-hover:text-saffron transition">
                          {bundle.title}
                        </h2>
                        <span className="text-[11px] text-achromatic-muted font-mono">/{bundle.name}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                      {bundle.metrics.reductionPercent}% saved
                    </span>
                  </div>

                  <p className="text-xs text-achromatic-muted line-clamp-2 leading-relaxed min-h-[32px]">
                    {bundle.description || `Autonomously compiled Splice Code Mode MCP for ${bundle.title}.`}
                  </p>

                  {/* Metrics Badges */}
                  <div className="mt-4 grid grid-cols-2 gap-2 p-2.5 border border-achromatic-border bg-achromatic-elevated text-xs font-mono">
                    <div>
                      <span className="text-achromatic-muted text-[10px] block uppercase">Endpoints</span>
                      <strong className="text-achromatic-ink">{bundle.endpoints.length}</strong>
                    </div>
                    <div>
                      <span className="text-achromatic-muted text-[10px] block uppercase">Schema Context</span>
                      <strong className="text-emerald-500 font-bold">{bundle.metrics.spliceMcpTokens} tokens</strong>
                    </div>
                  </div>

                  {/* Command preview */}
                  <div className="mt-3 p-2 border border-achromatic-border bg-achromatic-bg text-[11px] font-mono text-achromatic-ink truncate">
                    <code>npx @postpipe/splice serve {bundle.name}</code>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 pt-3 border-t border-achromatic-border flex items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={(e) => handleCopy(`npx @postpipe/splice serve ${bundle.name}`, bundle.name, e)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-achromatic-border bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-ink text-xs font-mono transition"
                    title="Copy CLI command"
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? 'Copied' : 'Run CLI'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedItem({ type: 'splice', data: bundle })}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </button>
                    <Link
                      href={`/playground?splice=${bundle.name}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition"
                    >
                      <span>Sandbox</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

        {/* 2. Community MCPs (Universal Code Mode Wrapped) */}
        {(activeTab === 'all' || activeTab === 'community') &&
          displayedCommunity.map((mcp) => {
            const logo = getLogo(mcp.slug);
            const isCopied = copiedSlug === mcp.slug;
            const isRawMode = !!rawModeCards[mcp.slug];

            // Code Mode command vs raw command
            const rawCmd = mcp.installCmd || `npx -y ${mcp.slug}`;
            const codeModeCmd = `npx @postpipe/splice wrap ${rawCmd}`;
            const displayedCmd = isRawMode ? rawCmd : codeModeCmd;

            return (
              <div
                key={`comm-${mcp.slug}`}
                onClick={() => setSelectedItem({ type: 'community', data: mcp })}
                className="flat-card p-5 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl p-1.5 border border-achromatic-border bg-achromatic-elevated">{logo}</span>
                      <div>
                        <h2 className="font-sans font-bold text-achromatic-ink text-base leading-tight group-hover:text-saffron transition">
                          {mcp.title}
                        </h2>
                        <span className="text-[11px] text-achromatic-muted font-mono">@{mcp.slug}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-achromatic-border bg-achromatic-elevated text-achromatic-muted uppercase">
                      {mcp.category || 'Ecosystem'}
                    </span>
                  </div>

                  <p className="text-xs text-achromatic-muted line-clamp-2 leading-relaxed min-h-[32px]">
                    {mcp.description || 'Community Model Context Protocol server.'}
                  </p>

                  {/* Mode Selector Toggle: Splice Code Mode (380 tok) vs Raw MCP (~16k tok) */}
                  <div className="mt-4 flex items-center justify-between border border-achromatic-border p-1 bg-achromatic-elevated" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isRawMode) toggleRawMode(mcp.slug, e);
                      }}
                      className={`flex-1 text-[10px] font-mono py-1 px-1.5 transition text-center ${
                        !isRawMode ? 'bg-saffron text-white font-bold' : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      ⚡ Code Mode (380 tok)
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isRawMode) toggleRawMode(mcp.slug, e);
                      }}
                      className={`flex-1 text-[10px] font-mono py-1 px-1.5 transition text-center ${
                        isRawMode ? 'bg-achromatic-border text-achromatic-ink font-bold' : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      🐢 Raw MCP (~16k tok)
                    </button>
                  </div>

                  {/* Command snippet display */}
                  <div className="mt-2 p-2 border border-achromatic-border bg-achromatic-bg text-[11px] font-mono text-achromatic-ink truncate">
                    <code>{displayedCmd}</code>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 pt-3 border-t border-achromatic-border flex items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={(e) =>
                      handleCopy(
                        JSON.stringify(
                          {
                            mcpServers: {
                              [mcp.slug]: isRawMode
                                ? {
                                    command: mcp.installCmd?.split(' ')[0] || 'npx',
                                    args: mcp.installCmd ? mcp.installCmd.split(' ').slice(1) : ['-y', mcp.slug],
                                  }
                                : {
                                    command: 'npx',
                                    args: ['-y', '@postpipe/splice', 'wrap', ...rawCmd.split(' ')],
                                  },
                            },
                          },
                          null,
                          2
                        ),
                        mcp.slug,
                        e
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-achromatic-border bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-ink text-xs font-mono transition"
                    title={isRawMode ? 'Copy raw MCP config' : 'Copy 380-token Splice Code Mode config'}
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? 'Copied' : isRawMode ? 'Copy Raw' : 'Copy Code Mode'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedItem({ type: 'community', data: mcp })}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </button>

                    {mcp.githubUrl && (
                      <a
                        href={mcp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink transition"
                        title="GitHub Source"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Pagination Controls */}
      {totalVisible > displayLimit && (
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="w-full sm:w-auto px-6 py-2.5 border border-saffron bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition"
          >
            Load More (+48)
          </button>
          <button
            onClick={() => setDisplayLimit(99999)}
            className="w-full sm:w-auto px-5 py-2.5 border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-muted hover:text-achromatic-ink text-xs font-mono transition"
          >
            Show All ({totalVisible})
          </button>
        </div>
      )}

      {/* Detail Slide-Over Drawer */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
