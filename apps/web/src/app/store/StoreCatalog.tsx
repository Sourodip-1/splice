'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Search, Zap, ExternalLink, Globe, Sparkles } from 'lucide-react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';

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

  // Reset display limit when filters change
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

  // Map thin splice names for easy matching with community MCPs
  const thinSpliceNames = new Set(bundles.map(b => b.name.toLowerCase()));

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

  const handleCopy = (text: string, slug: string) => {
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
    <div>
      {/* Search Bar & Type Tabs */}
      <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start">
          <button
            onClick={() => handleTabChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            All MCPs ({bundles.length + communityMcps.length})
          </button>
          <button
            onClick={() => handleTabChange('splices')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'splices'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Zap className="h-3.5 w-3.5 text-amber-400" />
            <span>⚡ Thin Splices ({bundles.length})</span>
          </button>
          <button
            onClick={() => handleTabChange('community')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'community'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span>🌐 Community ({communityMcps.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={`Search ${bundles.length + communityMcps.length}+ MCP servers...`}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 pl-10 pr-4 py-2.5 text-xs text-white focus:border-indigo-500 focus:outline-none placeholder:text-slate-500 font-sans"
          />
        </div>
      </div>

      {/* Category Chips (Shown when viewing community or all) */}
      {activeTab !== 'splices' && (
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition border ${
                activeCategory === cat
                  ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid of Results */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Thin Splices */}
        {(activeTab === 'all' || activeTab === 'splices') &&
          displayedSplices.map((bundle) => {
            const logo = getLogo(bundle.name);
            const isCopied = copiedSlug === bundle.name;

            return (
              <div
                key={`splice-${bundle.name}`}
                className="glow-card rounded-2xl p-6 flex flex-col justify-between transition hover:border-slate-700 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-gradient-to-l from-indigo-500/10 to-transparent w-24 h-24 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">{logo}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="font-bold text-white text-base leading-tight">{bundle.title}</h2>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">/{bundle.name}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {bundle.metrics.reductionPercent}% saved
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed min-h-[32px]">
                    {bundle.description || `Autonomously compiled Splice Code Mode MCP for ${bundle.title}.`}
                  </p>

                  {/* Metrics Badges */}
                  <div className="mt-4 grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
                    <div>
                      <span className="text-slate-500 text-[10px] block uppercase font-mono">Endpoints</span>
                      <strong className="text-white font-mono">{bundle.endpoints.length}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block uppercase font-mono">Schema Context</span>
                      <strong className="text-emerald-400 font-mono">{bundle.metrics.spliceMcpTokens} tokens</strong>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopy(`npx @postpipe/splice serve ${bundle.name}`, bundle.name)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-mono transition"
                    title="Copy CLI command"
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? 'Copied CLI' : 'Run CLI'}</span>
                  </button>

                  <Link
                    href={`/playground?splice=${bundle.name}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
                  >
                    <span>Test Sandbox</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}

        {/* 2. Community MCPs */}
        {(activeTab === 'all' || activeTab === 'community') &&
          displayedCommunity.map((mcp) => {
            const logo = getLogo(mcp.slug);
            const isCopied = copiedSlug === mcp.slug;
            const hasThinAlternative = thinSpliceNames.has(mcp.slug.toLowerCase().replace(/[^a-z0-9]/g, ''));

            return (
              <div
                key={`comm-${mcp.slug}`}
                className="rounded-2xl border border-slate-800 bg-[#0d1017] p-6 flex flex-col justify-between transition hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">{logo}</span>
                      <div>
                        <h2 className="font-bold text-white text-base leading-tight">{mcp.title}</h2>
                        <span className="text-[11px] text-slate-500 font-mono">@{mcp.slug}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {mcp.category || 'Ecosystem'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed min-h-[32px]">
                    {mcp.description || 'Community Model Context Protocol server.'}
                  </p>

                  {/* Config snippet display */}
                  <div className="mt-4 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[11px] font-mono text-slate-400 truncate">
                    <code>{mcp.installCmd || `npx -y ${mcp.slug}`}</code>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() =>
                      handleCopy(
                        JSON.stringify(
                          {
                            mcpServers: {
                              [mcp.slug]: {
                                command: mcp.installCmd?.split(' ')[0] || 'npx',
                                args: mcp.installCmd ? mcp.installCmd.split(' ').slice(1) : ['-y', mcp.slug],
                              },
                            },
                          },
                          null,
                          2
                        ),
                        mcp.slug
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-mono transition"
                    title="Copy Claude Desktop config JSON"
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? 'Copied Config' : 'Copy Config'}</span>
                  </button>

                  {mcp.githubUrl && (
                    <a
                      href={mcp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {/* Pagination / Load More Controls */}
      {totalVisible > displayLimit && (
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition"
          >
            Load More (+48)
          </button>
          <button
            onClick={() => setDisplayLimit(99999)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-xs font-medium transition"
          >
            Show All ({totalVisible})
          </button>
        </div>
      )}
    </div>
  );
}
