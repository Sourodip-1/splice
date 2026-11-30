'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Plus, Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';
import { MandalaPlusButton, ChakraWeaveButton } from '@/components/CraftButtons';

interface DashboardStatsData {
  publishedMcpsCount: number;
  publishedBundlesCount: number;
  draftsCount: number;
  totalSavesCount: number;
  totalViewsCount: number;
  averageRating: number;
  recentActivities: {
    id: string;
    action: string;
    itemType: string;
    itemId?: string;
    metadata?: unknown;
    createdAt: string;
  }[];
}

type WorkspaceTab = 'bundles' | 'mcps' | 'activity';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStatsData | null>(null);
  const [recentMcps, setRecentMcps] = useState<any[]>([]);
  const [recentBundles, setRecentBundles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('bundles');
  const [filterQuery, setFilterQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadStats() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
          setRecentMcps(data.mcps || []);
          setRecentBundles(data.bundles || []);
        }
      } catch (err) {
        console.error('Failed to load dashboard statistics:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadStats();
  }, []);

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

  const copyCommand = (e: React.MouseEvent, id: string, cmd: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
  };

  const formatAction = (act: string, itemType: string) => {
    switch (act) {
      case 'published_mcp':
        return 'Published MCP server';
      case 'published_bundle':
        return 'Published CoWork bundle';
      case 'saved_item':
        return `Saved ${itemType === 'mcp' ? 'MCP server' : 'bundle'}`;
      case 'reviewed_item':
        return `Reviewed ${itemType === 'mcp' ? 'MCP server' : 'bundle'}`;
      case 'forked_bundle':
        return 'Forked bundle';
      case 'saved_draft_mcp':
      case 'saved_draft_bundle':
        return `Saved draft ${itemType}`;
      default:
        return act.replace(/_/g, ' ');
    }
  };

  const viewAllHref =
    activeTab === 'bundles'
      ? '/dashboard/bundles'
      : activeTab === 'mcps'
        ? '/dashboard/mcps'
        : '/dashboard/recent';

  const activities = stats?.recentActivities || [];

  const q = filterQuery.trim().toLowerCase();
  const filteredBundles = useMemo(
    () =>
      !q
        ? recentBundles
        : recentBundles.filter(
            (b) =>
              b.title?.toLowerCase().includes(q) ||
              b.shortDescription?.toLowerCase().includes(q) ||
              b.slug?.toLowerCase().includes(q)
          ),
    [recentBundles, q]
  );

  const filteredMcps = useMemo(
    () =>
      !q
        ? recentMcps
        : recentMcps.filter(
            (m) =>
              m.name?.toLowerCase().includes(q) ||
              m.shortDescription?.toLowerCase().includes(q) ||
              m.slug?.toLowerCase().includes(q)
          ),
    [recentMcps, q]
  );

  const filteredActivities = useMemo(
    () =>
      !q
        ? activities
        : activities.filter((act) =>
            formatAction(act.action, act.itemType).toLowerCase().includes(q)
          ),
    [activities, q]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl text-achromatic-ink font-semibold tracking-[-0.03em]">
            Welcome back, {user?.name || 'Developer'}
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1">
            Workspace overview for your MCP servers and CoWork bundles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('splice:open-command-palette'))}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition cursor-pointer"
            title="Open Command Palette"
          >
            <span>Quick Jump</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded border border-achromatic-border bg-achromatic-bg">
              ⌘K
            </kbd>
          </button>
          <MandalaPlusButton href="/dashboard/mcps/new">
            Add MCP
          </MandalaPlusButton>
          <ChakraWeaveButton href="/dashboard/bundles/new">
            Create Bundle
          </ChakraWeaveButton>
        </div>
      </div>

      {/* Unified Metric Bar */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: SMOOTH_EASE }}
        className="rounded-xl border border-achromatic-border bg-achromatic-surface grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-achromatic-border"
      >
        <div className="px-5 py-4">
          <div className="font-sans text-xs font-medium text-achromatic-muted">MCP Servers</div>
          <div className="text-2xl font-sans font-semibold text-achromatic-ink tabular-nums mt-1">
            {isLoading ? '—' : stats?.publishedMcpsCount ?? 0}
          </div>
        </div>
        <div className="px-5 py-4">
          <div className="font-sans text-xs font-medium text-achromatic-muted">CoWork Bundles</div>
          <div className="text-2xl font-sans font-semibold text-achromatic-ink tabular-nums mt-1">
            {isLoading ? '—' : stats?.publishedBundlesCount ?? 0}
          </div>
        </div>
        <div className="px-5 py-4">
          <div className="font-sans text-xs font-medium text-achromatic-muted">Total Views</div>
          <div className="text-2xl font-sans font-semibold text-achromatic-ink tabular-nums mt-1">
            {isLoading ? '—' : stats?.totalViewsCount ?? 0}
          </div>
        </div>
        <div className="px-5 py-4">
          <div className="font-sans text-xs font-medium text-achromatic-muted">Saves</div>
          <div className="text-2xl font-sans font-semibold text-achromatic-ink tabular-nums mt-1">
            {isLoading ? '—' : stats?.totalSavesCount ?? 0}
          </div>
        </div>
      </motion.div>

      {/* Main Workspace Panel */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, delay: 0.04, ease: SMOOTH_EASE }}
        className="rounded-xl border border-achromatic-border bg-achromatic-surface overflow-hidden"
      >
        {/* Panel Header with Animated Tabs + Quick Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3 border-b border-achromatic-border">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'bundles', label: 'Bundles', count: recentBundles.length },
                { id: 'mcps', label: 'MCP Servers', count: recentMcps.length },
                { id: 'activity', label: 'Activity', count: activities.length },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-1.5 rounded-lg font-sans text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'text-achromatic-ink font-semibold'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dashboardWorkspaceTab"
                      transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                      className="absolute inset-0 rounded-lg bg-achromatic-bg border border-achromatic-border"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 text-[11px] opacity-60 tabular-nums">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex items-center rounded-lg border border-achromatic-border bg-achromatic-bg px-2.5 py-1.5 focus-within:border-saffron transition-colors">
              <Search className="w-3.5 h-3.5 text-achromatic-muted shrink-0 mr-2" />
              <input
                ref={searchInputRef}
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter..."
                className="w-28 sm:w-40 bg-transparent font-sans text-xs text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none"
              />
              <kbd className="hidden sm:inline text-[10px] font-mono text-achromatic-muted ml-1.5">
                /
              </kbd>
            </div>

            <Link
              href={viewAllHref}
              className="font-sans text-xs font-medium text-achromatic-muted hover:text-achromatic-ink transition flex items-center gap-1 shrink-0"
            >
              <span>View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Panel Body */}
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2">
            <SpliceLoader className="w-7 h-7" />
            <span className="text-xs font-mono text-achromatic-muted">Loading workspace...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            >
              {activeTab === 'bundles' ? (
                filteredBundles.length === 0 ? (
                  <div className="py-14 px-6 text-center space-y-2.5">
                    <p className="text-xs font-mono text-achromatic-muted">
                      {q ? `No bundles matching "${filterQuery}".` : 'No CoWork bundles created yet.'}
                    </p>
                    {!q && (
                      <Link
                        href="/dashboard/bundles/new"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-saffron hover:underline"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Create your first bundle</span>
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-achromatic-border">
                    {filteredBundles.map((b) => {
                      const cliCmd = `npx @splice-mcp/splice run ${b.slug || b.id}`;
                      const isCopied = copiedId === `bundle-${b.id}`;
                      return (
                        <Link
                          key={b.id}
                          href={`/cowork/bundle/${b.id}`}
                          className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-achromatic-bg/60 transition-colors group"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-sm font-medium text-achromatic-ink group-hover:text-saffron transition-colors truncate">
                                {b.title}
                              </span>
                              {b.isDraft && (
                                <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">
                                  Draft
                                </span>
                              )}
                            </div>
                            <p className="font-sans text-xs text-achromatic-muted truncate mt-0.5">
                              {b.shortDescription || 'Multi-tool CoWork bundle.'}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 text-xs font-mono text-achromatic-muted">
                            <span className="hidden md:inline tabular-nums">
                              {b.viewsCount ?? 0} views
                            </span>
                            <button
                              type="button"
                              onClick={(e) => copyCommand(e, `bundle-${b.id}`, cliCmd)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink/40 text-[11px] text-achromatic-ink transition cursor-pointer"
                              title={`Copy: ${cliCmd}`}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-500" />
                                  <span className="text-emerald-500">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-achromatic-muted" />
                                  <span>CLI</span>
                                </>
                              )}
                            </button>
                            <ArrowUpRight className="w-4 h-4 group-hover:text-achromatic-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )
              ) : activeTab === 'mcps' ? (
                filteredMcps.length === 0 ? (
                  <div className="py-14 px-6 text-center space-y-2.5">
                    <p className="text-xs font-mono text-achromatic-muted">
                      {q
                        ? `No MCP servers matching "${filterQuery}".`
                        : 'No MCP servers registered under your account.'}
                    </p>
                    {!q && (
                      <Link
                        href="/dashboard/mcps/new"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-saffron hover:underline"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Submit your first MCP</span>
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-achromatic-border">
                    {filteredMcps.map((m) => {
                      const cliCmd = `npx @splice-mcp/splice add ${m.slug}`;
                      const isCopied = copiedId === `mcp-${m.id}`;
                      return (
                        <Link
                          key={m.id}
                          href={`/cowork/mcp/${m.slug}`}
                          className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-achromatic-bg/60 transition-colors group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                              {getMcpIcon(m.slug, 'w-4 h-4')}
                            </div>
                            <div className="min-w-0">
                              <div className="font-sans text-sm font-medium text-achromatic-ink group-hover:text-saffron transition-colors truncate">
                                {m.name}
                              </div>
                              <p className="font-sans text-xs text-achromatic-muted truncate mt-0.5">
                                {m.shortDescription || 'Model Context Protocol server.'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 text-xs font-mono text-achromatic-muted">
                            <span className="hidden md:inline tabular-nums">
                              {m.viewsCount ?? 0} views
                            </span>
                            <button
                              type="button"
                              onClick={(e) => copyCommand(e, `mcp-${m.id}`, cliCmd)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink/40 text-[11px] text-achromatic-ink transition cursor-pointer"
                              title={`Copy: ${cliCmd}`}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-500" />
                                  <span className="text-emerald-500">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-achromatic-muted" />
                                  <span>CLI</span>
                                </>
                              )}
                            </button>
                            <ArrowUpRight className="w-4 h-4 group-hover:text-achromatic-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )
              ) : filteredActivities.length === 0 ? (
                <div className="py-14 px-6 text-center">
                  <p className="text-xs font-mono text-achromatic-muted">
                    {q ? `No activity matching "${filterQuery}".` : 'No recent activity recorded.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-achromatic-border">
                  {filteredActivities.map((act) => (
                    <div
                      key={act.id}
                      className="flex items-center justify-between gap-4 px-5 py-3 text-xs font-mono"
                    >
                      <span className="text-achromatic-ink truncate">
                        {formatAction(act.action, act.itemType)}
                      </span>
                      <span className="text-[11px] text-achromatic-muted shrink-0 tabular-nums">
                        {new Date(act.createdAt).toLocaleDateString()} ·{' '}
                        {new Date(act.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
}
