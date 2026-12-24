'use client';

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { X, Search, Check } from 'lucide-react';
import { SpliceBundle, CommunityMcp } from '@splice-mcp/core';
import type { DbMarketplaceMcp } from '@splice-mcp/store';
import { McpDetailDrawer, DetailItem } from '@/components/McpDetailDrawer';
import { McpIcon } from '@/components/svg/McpBrandIcons';
import {
  SpliceRegistryCard,
  CliInjectionModal,
  type CliInjectionModalItem,
} from '@/components/ui/splice-registry-card';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

export type StoreTab = 'discover' | 'trending' | 'recent' | 'splices' | 'community';

// Curated Popularity Priorities: Famous/useful services appear first
const CURATED_SAMPLE_ROUTES: Record<string, string[]> = {
  stripe: ['POST /v1/payment_intents', 'GET /v1/customers/{id}', 'POST /v1/refunds'],
  github: ['GET /repos/{owner}/{repo}/pulls', 'POST /repos/{owner}/{repo}/issues', 'GET /user/repos'],
  linear: ['POST /graphql · issueCreate', 'GET /graphql · teamCycles', 'GET /graphql · viewer'],
  resend: ['POST /emails', 'GET /emails/{id}/events', 'POST /audiences'],
  supabase: ['GET /v1/projects/{ref}/branches', 'POST /v1/projects/{ref}/database/query', 'GET /v1/projects'],
  slack: ['POST /chat.postMessage', 'GET /conversations.list', 'GET /users.info'],
  neon: ['GET /projects/{id}/branches', 'POST /projects/{id}/endpoints', 'GET /projects'],
  postgres: ['POST /query', 'GET /schemas/tables', 'POST /explain'],
  docker: ['GET /containers/json', 'POST /containers/create', 'GET /images/json'],
  cloudflare: ['GET /zones/{zone_id}/dns_records', 'POST /zones/{zone_id}/purge_cache', 'GET /zones'],
  twilio: ['POST /Accounts/{sid}/Messages.json', 'GET /Accounts/{sid}/Calls.json', 'GET /Accounts/{sid}'],
  notion: ['POST /v1/databases/{id}/query', 'POST /v1/pages', 'GET /v1/blocks/{id}/children'],
  sentry: ['GET /projects/{org}/{proj}/issues/', 'GET /issues/{id}/events/', 'PUT /issues/{id}/'],
  openai: ['POST /v1/responses', 'POST /v1/embeddings', 'GET /v1/models'],
  gitlab: ['GET /projects/{id}/merge_requests', 'POST /projects/{id}/issues', 'GET /projects'],
  asana: ['GET /projects/{gid}/tasks', 'POST /tasks', 'PUT /tasks/{gid}'],
};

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
    if (
      clean === key ||
      clean.startsWith(`${key}-`) ||
      clean.endsWith(`-${key}`) ||
      clean.includes(key)
    ) {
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
  if (
    text.includes('stripe') ||
    text.includes('payment') ||
    text.includes('billing') ||
    text.includes('finance') ||
    text.includes('adyen') ||
    text.includes('bank')
  ) {
    return 'Payments & Finance';
  }
  if (
    text.includes('github') ||
    text.includes('gitlab') ||
    text.includes('git') ||
    text.includes('docker') ||
    text.includes('developer') ||
    text.includes('cli') ||
    text.includes('postman') ||
    text.includes('api')
  ) {
    return 'Developer Tools';
  }
  if (
    text.includes('slack') ||
    text.includes('twilio') ||
    text.includes('resend') ||
    text.includes('mail') ||
    text.includes('sms') ||
    text.includes('chat') ||
    text.includes('message')
  ) {
    return 'Communication';
  }
  if (
    text.includes('cloud') ||
    text.includes('aws') ||
    text.includes('azure') ||
    text.includes('digitalocean') ||
    text.includes('server') ||
    text.includes('deploy') ||
    text.includes('devops')
  ) {
    return 'Cloud & DevOps';
  }
  if (
    text.includes('database') ||
    text.includes('sql') ||
    text.includes('postgres') ||
    text.includes('neon') ||
    text.includes('storage') ||
    text.includes('data')
  ) {
    return 'Database & Storage';
  }
  if (
    text.includes('ai') ||
    text.includes('model') ||
    text.includes('bot') ||
    text.includes('automation') ||
    text.includes('agent')
  ) {
    return 'AI & Automation';
  }
  if (
    text.includes('asana') ||
    text.includes('jira') ||
    text.includes('atlassian') ||
    text.includes('task') ||
    text.includes('project') ||
    text.includes('notion')
  ) {
    return 'Productivity';
  }
  if (
    text.includes('auth') ||
    text.includes('security') ||
    text.includes('pass') ||
    text.includes('key')
  ) {
    return 'Security & Auth';
  }
  return 'Ecosystem';
}

function cleanDescription(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

type StoreGridItem =
  | { kind: 'splice'; data: SpliceBundle }
  | { kind: 'marketplace'; data: DbMarketplaceMcp }
  | { kind: 'community'; data: CommunityMcp };

export default function StoreCatalog({
  bundles,
  communityMcps = [],
  marketplaceMcps = [],
}: {
  bundles: SpliceBundle[];
  communityMcps?: CommunityMcp[];
  marketplaceMcps?: DbMarketplaceMcp[];
}) {
  const [activeTab, setActiveTab] = useState<StoreTab>('discover');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [displayLimit, setDisplayLimit] = useState<number>(48);
  const [layoutMode, setLayoutMode] = useState<'bento' | 'uniform'>('bento');
  const [selectedItem, setSelectedItem] = useState<DetailItem | null>(null);
  const [modalItem, setModalItem] = useState<CliInjectionModalItem | null>(null);
  const [rawModeCards, setRawModeCards] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((label: string) => {
    setToast(`Copied ${label}`);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(timer);
  }, [toast]);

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

  const toggleRawMode = (slug: string, raw: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    setRawModeCards((prev) => ({
      ...prev,
      [slug]: raw,
    }));
  };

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

  const marketplaceSlugs = useMemo(
    () =>
      new Set(marketplaceMcps.map((m) => m.slug.toLowerCase().replace(/^[@/]/, ''))),
    [marketplaceMcps]
  );

  const sortedMarketplace = useMemo(() => {
    if (activeTab === 'recent') {
      return [...marketplaceMcps].sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });
    }
    return [...marketplaceMcps].sort((a, b) => {
      const scoreA = getPopularityScore(a.slug, a.name);
      const scoreB = getPopularityScore(b.slug, b.name);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return (b.savesCount || 0) - (a.savesCount || 0);
    });
  }, [marketplaceMcps, activeTab]);

  const sortedCommunity = useMemo(() => {
    const deduped = communityMcps.filter(
      (c) => !marketplaceSlugs.has(c.slug.toLowerCase().replace(/^[@/]/, ''))
    );
    if (activeTab === 'recent') {
      return [...deduped].sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });
    }
    return [...deduped].sort((a, b) => {
      const scoreA = getPopularityScore(a.slug, a.title);
      const scoreB = getPopularityScore(b.slug, b.title);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.slug.localeCompare(b.slug);
    });
  }, [communityMcps, marketplaceSlugs, activeTab]);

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

  const filteredMarketplace = sortedMarketplace.filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch =
      m.slug.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      (m.shortDescription && m.shortDescription.toLowerCase().includes(q)) ||
      (m.description && m.description.toLowerCase().includes(q));
    const matchesCategory = activeCategory === 'All' || m.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
    (isBoth || activeTab === 'community' ? filteredMarketplace.length + filteredCommunity.length : 0);

  const displayedSplices =
    isBoth || activeTab === 'splices' ? filteredSplices.slice(0, displayLimit) : [];

  const remainingAfterSplices = Math.max(0, displayLimit - displayedSplices.length);
  const displayedMarketplace =
    isBoth || activeTab === 'community'
      ? activeTab === 'community'
        ? filteredMarketplace.slice(0, displayLimit)
        : filteredMarketplace.slice(0, remainingAfterSplices)
      : [];

  const remainingLimit = Math.max(
    0,
    displayLimit - displayedSplices.length - displayedMarketplace.length
  );
  const displayedCommunity =
    isBoth || activeTab === 'community' ? filteredCommunity.slice(0, remainingLimit) : [];

  const storeGridItems = useMemo(() => {
    const items: StoreGridItem[] = [];
    if (activeTab === 'recent') {
      for (const mcp of displayedMarketplace) items.push({ kind: 'marketplace', data: mcp });
      for (const bundle of displayedSplices) items.push({ kind: 'splice', data: bundle });
      for (const mcp of displayedCommunity) items.push({ kind: 'community', data: mcp });
      return items;
    }
    if (isBoth || activeTab === 'splices') {
      for (const bundle of displayedSplices) items.push({ kind: 'splice', data: bundle });
    }
    if (isBoth || activeTab === 'community') {
      for (const mcp of displayedMarketplace) items.push({ kind: 'marketplace', data: mcp });
      for (const mcp of displayedCommunity) items.push({ kind: 'community', data: mcp });
    }
    return items;
  }, [isBoth, activeTab, displayedSplices, displayedMarketplace, displayedCommunity]);

  const totalCommunityCount = sortedMarketplace.length + sortedCommunity.length;
  const tabs: { id: StoreTab; label: string; count?: number }[] = [
    { id: 'discover', label: 'Discover', count: bundles.length + totalCommunityCount },
    { id: 'trending', label: 'Trending' },
    { id: 'recent', label: 'Recent' },
    { id: 'splices', label: 'Thin Splices', count: bundles.length },
    { id: 'community', label: 'Community', count: totalCommunityCount },
  ];

  return (
    <div className="space-y-5 pt-6">
      {/* Minimal Toolbar: Tabs + Search + Layout Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-0.5 overflow-x-auto rounded-lg border border-achromatic-border bg-achromatic-surface p-0.5 self-start max-w-full no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors active:scale-[0.97] cursor-pointer ${
                  isActive
                    ? 'text-achromatic-ink'
                    : 'text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="store-tab-active"
                    className="absolute inset-0 rounded-md bg-achromatic-elevated"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="relative z-10 font-mono text-[10.5px] tabular-nums opacity-65">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-achromatic-muted" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Filter MCP servers..."
              className="h-8 w-full rounded-lg border border-achromatic-border bg-achromatic-surface pl-8 pr-8 text-xs text-achromatic-ink placeholder:text-achromatic-muted transition-colors focus:border-achromatic-ink/35 focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-achromatic-border bg-achromatic-bg px-1.5 py-0.2 font-mono text-[10px] text-achromatic-muted">
                /
              </kbd>
            )}
          </div>

          {/* Bento / Uniform Toggle */}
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
                    layoutId="store-layout-active"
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
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar whitespace-nowrap">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`h-7 rounded-full border px-3 text-[11.5px] font-medium transition-all active:scale-[0.96] cursor-pointer shrink-0 ${
                isSelected
                  ? 'border-achromatic-ink bg-achromatic-ink text-achromatic-bg'
                  : 'border-achromatic-border bg-achromatic-surface text-achromatic-muted hover:border-achromatic-ink/30 hover:text-achromatic-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Registry Grid */}
      {storeGridItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 pt-1">
          {storeGridItems.map((entry, idx) => {
            const isFeatured = layoutMode === 'bento' && idx === 0;

            if (entry.kind === 'splice') {
              const bundle = entry.data;
              const endpointsCount =
                bundle.metrics?.endpointCount ??
                (Array.isArray(bundle.endpoints) ? bundle.endpoints.length : 0);
              const sampleRoutes = Array.isArray(bundle.endpoints)
                ? bundle.endpoints
                    .filter(
                      (ep): ep is NonNullable<typeof ep> =>
                        Boolean(
                          ep &&
                            typeof ep.method === 'string' &&
                            typeof ep.path === 'string'
                        )
                    )
                    .slice(0, 3)
                    .map((ep) => `${ep.method.toUpperCase()} ${ep.path}`)
                : [];
              const curatedRoutes = CURATED_SAMPLE_ROUTES[bundle.name.toLowerCase()];
              const fallbackRoutes = ['POST /search', 'GET /describe', 'POST /execute'];
              const baseRoutes =
                sampleRoutes.length > 0
                  ? sampleRoutes
                  : curatedRoutes && curatedRoutes.length > 0
                    ? curatedRoutes
                    : fallbackRoutes;
              const resolvedRoutes =
                endpointsCount > baseRoutes.length
                  ? [
                      ...baseRoutes,
                      `+${(endpointsCount - baseRoutes.length).toLocaleString()} more endpoints`,
                    ]
                  : baseRoutes;
              const category = getBundleCategory(bundle);
              const cliCommand = `npx @splice-mcp/splice add ${bundle.name}`;
              const iconEl = <McpIcon slug={bundle.name} className="h-5 w-5" />;

              return (
                <SpliceRegistryCard
                  key={`splice-${bundle.name || 'item'}-${idx}`}
                  title={bundle.title}
                  slug={bundle.name}
                  subtitle={category.split(' ')[0]}
                  stageHeaderLeft={isFeatured ? category : `/${bundle.name}`}
                  metricLabel={`${endpointsCount.toLocaleString()} ops`}
                  stageFooterRight="OpenAPI 3.1 · Code Mode"
                  description={cleanDescription(
                    bundle.description ||
                      `Pre-compiled Splice Code Mode MCP server for ${bundle.title}.`
                  )}
                  icon={iconEl}
                  sampleItems={resolvedRoutes}
                  cliCommand={cliCommand}
                  displayCommand={isFeatured ? cliCommand : `splice add ${bundle.name}`}
                  promptText={`Install and configure the ${bundle.title} MCP server via Splice using \`${cliCommand}\`, then verify connectivity against /${bundle.name}.`}
                  featured={isFeatured}
                  forceCompact={layoutMode === 'uniform'}
                  onInspect={() => setSelectedItem({ type: 'splice', data: bundle })}
                  onCopyCli={() => {
                    showToast(`CLI command (${bundle.name})`);
                    dispatchEnvSetupGuide({
                      slug: bundle.name,
                      title: bundle.title,
                      cli: cliCommand,
                      requiredEnv: getRequiredEnvVars(bundle.name),
                    });
                  }}
                  onCopyPrompt={() => showToast(`${bundle.title} prompt`)}
                  onCliInjection={() =>
                    setModalItem({
                      name: bundle.title,
                      slug: bundle.name,
                      metricLabel: `${endpointsCount.toLocaleString()} ops`,
                      icon: <McpIcon slug={bundle.name} className="h-4 w-4" />,
                      mode: 'add',
                    })
                  }
                />
              );
            }

            if (entry.kind === 'marketplace') {
              const mcp = entry.data;
              const manifest = mcp.manifest || {};
              const rawTools: any[] = Array.isArray(manifest.tools)
                ? manifest.tools
                : Array.isArray(manifest.capabilities?.tools)
                  ? manifest.capabilities.tools
                  : [];
              const toolCount = rawTools.length;
              const toolNames: string[] = rawTools
                .slice(0, 5)
                .map((t: any) => String(t?.name || t || '').trim())
                .filter(Boolean);
              const stageItems =
                toolNames.length === 0
                  ? ['search()', 'describe()', 'execute()']
                  : toolCount > toolNames.length
                    ? [...toolNames, `+${(toolCount - toolNames.length).toLocaleString()} more tools`]
                    : toolNames;
              const cliCommand = `npx @splice-mcp/splice add ${mcp.slug}`;
              const metricLabel =
                toolCount > 0 ? `${toolCount} tool${toolCount === 1 ? '' : 's'}` : 'Published';

              return (
                <SpliceRegistryCard
                  key={`market-${mcp.id || mcp.slug}-${idx}`}
                  title={mcp.name}
                  slug={mcp.slug}
                  subtitle={`@${mcp.publisherUsername || mcp.publisherName || 'community'}`}
                  stageHeaderLeft={isFeatured ? mcp.category || 'Published MCP' : `/${mcp.slug}`}
                  metricLabel={metricLabel}
                  stageFooterRight={mcp.version ? `v${mcp.version} · Published` : 'Published MCP'}
                  description={cleanDescription(
                    mcp.shortDescription || mcp.description || 'Published Model Context Protocol server.'
                  )}
                  icon={<McpIcon slug={mcp.slug} className="h-5 w-5" />}
                  sampleItems={stageItems}
                  cliCommand={cliCommand}
                  displayCommand={isFeatured ? cliCommand : `splice add ${mcp.slug}`}
                  promptText={`Install and configure the ${mcp.name} MCP server via Splice using \`${cliCommand}\`.`}
                  href={`/cowork/mcp/${mcp.slug}`}
                  featured={isFeatured}
                  forceCompact={layoutMode === 'uniform'}
                  onCopyCli={() => {
                    showToast(`CLI command (${mcp.slug})`);
                    dispatchEnvSetupGuide({
                      slug: mcp.slug,
                      title: mcp.name,
                      cli: cliCommand,
                      requiredEnv: getRequiredEnvVars(
                        mcp.slug,
                        (mcp.manifest as any)?.auth?.requiredEnv || (mcp.manifest as any)?.requiredEnv
                      ),
                    });
                  }}
                  onCopyPrompt={() => showToast(`${mcp.name} prompt`)}
                  onCliInjection={() =>
                    setModalItem({
                      name: mcp.name,
                      slug: mcp.slug,
                      metricLabel,
                      icon: <McpIcon slug={mcp.slug} className="h-4 w-4" />,
                      mode: 'add',
                    })
                  }
                />
              );
            }

            const mcp = entry.data;
            const isRawMode = Boolean(rawModeCards[mcp.slug]);
            const rawCmd = mcp.installCmd || `npx -y ${mcp.slug}`;
            const codeModeCmd = `npx @splice-mcp/splice wrap ${rawCmd}`;
            const cliCommand = isRawMode ? rawCmd : codeModeCmd;
            const metricLabel = mcp.stars ? `${mcp.stars.toLocaleString()} ★` : 'Community';

            return (
              <SpliceRegistryCard
                key={`comm-${mcp.slug || 'item'}-${idx}`}
                title={mcp.title}
                slug={mcp.slug}
                subtitle={mcp.category ? mcp.category.split(' ')[0] : 'Community'}
                stageHeaderLeft={isFeatured ? mcp.category || 'Community' : `@${mcp.slug}`}
                metricLabel={metricLabel}
                stageFooterRight={isRawMode ? 'Raw MCP · stdio' : 'Code Mode · Wrapped'}
                description={cleanDescription(
                  mcp.description || 'Community Model Context Protocol server.'
                )}
                icon={<McpIcon slug={mcp.slug} className="h-5 w-5" />}
                sampleItems={['search()', 'describe()', 'execute()']}
                cliCommand={cliCommand}
                displayCommand={isRawMode ? rawCmd : `splice wrap ${mcp.slug}`}
                promptText={`Install and configure the ${mcp.title} MCP server via Splice using \`${cliCommand}\`.`}
                externalUrl={undefined}
                featured={isFeatured}
                forceCompact={layoutMode === 'uniform'}
                onInspect={() => setSelectedItem({ type: 'community', data: mcp })}
                onCopyCli={() => {
                  showToast(`CLI command (${mcp.slug})`);
                  dispatchEnvSetupGuide({
                    slug: mcp.slug,
                    title: mcp.title,
                    cli: cliCommand,
                    requiredEnv: getRequiredEnvVars(mcp.slug),
                  });
                }}
                onCopyPrompt={() => showToast(`${mcp.title} prompt`)}
                onCliInjection={() =>
                  setModalItem({
                    name: mcp.title,
                    slug: mcp.slug,
                    metricLabel,
                    icon: <McpIcon slug={mcp.slug} className="h-4 w-4" />,
                    mode: 'wrap',
                    rawCommand: rawCmd,
                  })
                }
                extraControl={
                  <div
                    className="inline-flex w-full rounded-[8px] border border-achromatic-border bg-achromatic-bg p-0.5 font-mono text-[10.5px]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={(e) => toggleRawMode(mcp.slug, false, e)}
                      className={`flex-1 rounded-[6px] py-1 transition-colors cursor-pointer ${
                        !isRawMode
                          ? 'bg-achromatic-elevated text-achromatic-ink'
                          : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      Code Mode
                    </button>
                    <button
                      type="button"
                      onClick={(e) => toggleRawMode(mcp.slug, true, e)}
                      className={`flex-1 rounded-[6px] py-1 transition-colors cursor-pointer ${
                        isRawMode
                          ? 'bg-achromatic-elevated text-achromatic-ink'
                          : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      Raw
                    </button>
                  </div>
                }
              />
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-achromatic-border bg-achromatic-surface py-16 text-center">
          <p className="font-mono text-xs text-achromatic-muted">
            No MCP servers found matching &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCategory('All');
            }}
            className="mt-3 text-xs font-medium text-achromatic-ink underline underline-offset-4 hover:opacity-80 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalVisible > displayLimit && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setDisplayLimit((prev) => prev + 48)}
            className="inline-flex h-9 items-center justify-center rounded-md bg-achromatic-ink px-4 text-xs font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.97] cursor-pointer"
          >
            Load more (+48)
          </button>
          <button
            type="button"
            onClick={() => setDisplayLimit(99999)}
            className="inline-flex h-9 items-center justify-center rounded-md border border-achromatic-border bg-achromatic-surface px-4 text-xs font-medium text-achromatic-ink transition-all hover:bg-achromatic-elevated active:scale-[0.97] cursor-pointer"
          >
            Show all ({totalVisible})
          </button>
        </div>
      )}

      {/* Detail Drawer */}
      <McpDetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />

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
