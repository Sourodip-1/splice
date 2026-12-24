'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Bookmark,
  ShieldCheck,
  Check,
  Copy,
  Layers,
  GitFork,
  Terminal,
  Flag,
  Share2,
  Code2,
  Key,
  ExternalLink,
  Pencil
} from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { ItemReviewsSection } from '@/components/marketplace/ItemReviewsSection';
import { ReportAbuseModal } from '@/components/marketplace/ReportAbuseModal';
import { SpliceLoader } from '@/components/SpliceLoader';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';
import { useAuth } from '@/context/AuthContext';
import type { DbMarketplaceBundle, DbReview } from '@splice-mcp/store';

interface BundleDetailPageProps {
  params: Promise<{ id: string }>;
}

type TabKey = 'overview' | 'script' | 'install' | 'versions' | 'reviews';

export default function BundleDetailPage({ params }: BundleDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [bundle, setBundle] = useState<DbMarketplaceBundle | null>(null);
  const [reviews, setReviews] = useState<DbReview[]>([]);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [savesCount, setSavesCount] = useState<number>(0);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [activeIde, setActiveIde] = useState<'cursor' | 'claude' | 'antigravity' | 'vscode'>('cursor');
  const [copiedIde, setCopiedIde] = useState<boolean>(false);
  const [copiedCli, setCopiedCli] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [copiedAiPrompt, setCopiedAiPrompt] = useState<boolean>(false);
  const [isForking, setIsForking] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);

  useEffect(() => {
    async function loadBundle() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/marketplace/bundles/${encodeURIComponent(id)}`);
        if (res.ok) {
          const data = await res.json();
          setBundle(data.bundle);
          setReviews(data.reviews || []);
          setIsSaved(Boolean(data.isSaved));
          setSavesCount(data.bundle?.savesCount || 0);
        } else {
          setError('Bundle not found in the community catalog.');
        }
      } catch (err) {
        setError('Network error loading bundle details.');
      } finally {
        setIsLoading(false);
      }
    }
    loadBundle();
  }, [id]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }
    if (!bundle || isSaving) return;

    const prevSaved = isSaved;
    const prevCount = savesCount;
    const nextState = !prevSaved;
    setIsSaving(true);
    setIsSaved(nextState);
    setSavesCount((prev) => (nextState ? prev + 1 : Math.max(0, prev - 1)));

    try {
      const res = await fetch('/api/marketplace/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType: 'bundle', itemId: bundle.id }),
      });
      if (res.status === 401) {
        window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setIsSaved(Boolean(data.saved));
        if (typeof data.totalCount === 'number') {
          setSavesCount(data.totalCount);
        }
      } else {
        setIsSaved(prevSaved);
        setSavesCount(prevCount);
      }
    } catch {
      setIsSaved(prevSaved);
      setSavesCount(prevCount);
    } finally {
      setIsSaving(false);
    }
  };

  const handleForkBundle = async () => {
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }
    if (!bundle || isForking) return;

    setIsForking(true);
    try {
      const res = await fetch(`/api/marketplace/bundles/${bundle.id}/fork`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = await res.json();
        router.push(`/dashboard/bundles?highlight=${data.bundle?.id || ''}`);
      } else {
        alert('Failed to fork bundle');
      }
    } catch {
      alert('Error forking bundle');
    } finally {
      setIsForking(false);
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const copyCliCommand = () => {
    const cli = `npx @splice-mcp/splice run ${bundle?.slug || id}`;
    navigator.clipboard.writeText(cli);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
    dispatchEnvSetupGuide({
      slug: bundle?.slug || id,
      title: bundle?.title || id,
      cli,
      requiredEnv: getRequiredEnvVars(
        bundle?.slug || id,
        Array.isArray(bundle?.requiredEnv) ? bundle.requiredEnv : undefined,
        Array.isArray(bundle?.mcps) ? bundle.mcps : undefined
      ),
    });
  };

  const copyAiPrompt = () => {
    if (!bundle) return;
    const promptText = `Configure this Splice Bundle in my IDE (Cursor, Claude Desktop, Google Antigravity, or VS Code).

Bundle Name: ${bundle.title}
Identifier: ${bundle.slug || bundle.id}
Category: ${bundle.category || 'Developer Tools'}
Version: ${bundle.version || '1.0.0'}
Braided MCP Servers: ${(Array.isArray(bundle.mcps) ? bundle.mcps : []).join(', ') || 'Standard tools'}
Required Environment Variables: ${(Array.isArray(bundle.requiredEnv) ? bundle.requiredEnv : []).join(', ') || 'None required'}

Add this server to my MCP configuration:
- Name: splice-${bundle.slug || bundle.id}
- Command: npx
- Args: ["-y", "@splice-mcp/splice", "run", "${bundle.slug || bundle.id}"]

Instructions:
1. Locate or create my project's MCP configuration file (e.g. .cursor/mcp.json, claude_desktop_config.json, or antigravity.json).
2. Insert the server configuration with the command and args specified above.
3. If environment keys are required, prompt me to fill them in my local .env file.
4. Verify server initialization through Code Mode (search, describe, execute).`;

    navigator.clipboard.writeText(promptText);
    setCopiedAiPrompt(true);
    setTimeout(() => setCopiedAiPrompt(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <SpliceLoader className="w-12 h-12" />
          <p className="font-mono text-xs text-achromatic-muted">Loading Splice Bundle...</p>
        </div>
      </div>
    );
  }

  if (error || !bundle) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-4">
          <h2 className="font-editorial text-2xl text-achromatic-ink">Bundle Not Found</h2>
          <p className="font-sans text-xs text-achromatic-muted">{error || 'This bundle could not be located.'}</p>
          <Link
            href="/cowork"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink hover:border-achromatic-ink"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Marketplace</span>
          </Link>
        </div>
      </div>
    );
  }

  const publisher = bundle.publisherUsername || bundle.publisherName || 'splice';
  const mcpsList = Array.isArray(bundle.mcps) ? bundle.mcps : [];
  const envList = Array.isArray(bundle.requiredEnv) ? bundle.requiredEnv : [];
  const useCases = Array.isArray(bundle.exampleUseCases) ? bundle.exampleUseCases : [];

  const ideConfigs: Record<string, string> = {
    cursor: JSON.stringify(
      {
        mcpServers: {
          [`splice-${bundle.slug || bundle.id}`]: {
            command: 'npx',
            args: ['-y', `@splice-mcp/splice`, 'run', bundle.slug || bundle.id],
            env: Object.fromEntries(envList.map((e) => [e, `YOUR_${e}`])),
          },
        },
      },
      null,
      2
    ),
    claude: JSON.stringify(
      {
        mcpServers: {
          [`splice-${bundle.slug || bundle.id}`]: {
            command: 'npx',
            args: ['-y', `@splice-mcp/splice`, 'run', bundle.slug || bundle.id],
            env: Object.fromEntries(envList.map((e) => [e, `YOUR_${e}`])),
          },
        },
      },
      null,
      2
    ),
    antigravity: JSON.stringify(
      {
        mcp: {
          servers: {
            [`splice-${bundle.slug || bundle.id}`]: {
              command: 'npx',
              args: ['-y', `@splice-mcp/splice`, 'run', bundle.slug || bundle.id],
            },
          },
        },
      },
      null,
      2
    ),
    vscode: JSON.stringify(
      {
        'mcp.servers': {
          [`splice-${bundle.slug || bundle.id}`]: {
            type: 'stdio',
            command: 'npx',
            args: ['-y', `@splice-mcp/splice`, 'run', bundle.slug || bundle.id],
          },
        },
      },
      null,
      2
    ),
  };

  const copyIdeConfig = () => {
    navigator.clipboard.writeText(ideConfigs[activeIde]);
    setCopiedIde(true);
    setTimeout(() => setCopiedIde(false), 2000);
  };

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-achromatic-border">
          <Link
            href="/cowork"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Marketplace</span>
            <span>/</span>
            <span className="text-achromatic-ink font-semibold">{bundle.title}</span>
          </Link>

          <div className="flex items-center gap-2">
            {user?.id && bundle.userId === user.id && (
              <Link
                href={`/dashboard/bundles/${bundle.id}/edit`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-saffron/40 bg-saffron/10 hover:bg-saffron/15 text-xs font-sans font-medium text-saffron transition"
              >
                <Pencil className="w-3 h-3" />
                <span>Edit</span>
              </Link>
            )}

            <button
              type="button"
              onClick={copyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span className="text-emerald-500">Copied Link</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3 h-3 text-achromatic-muted" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsReportOpen(true)}
              className="p-1.5 text-achromatic-muted hover:text-red-500 rounded-lg hover:bg-achromatic-surface transition cursor-pointer"
              title="Report listing"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="py-8 flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-achromatic-border">
          <div className="flex items-start gap-4 sm:gap-5 min-w-0">
            <Layers className="w-10 h-10 sm:w-12 sm:h-12 text-saffron shrink-0 mt-1" />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-achromatic-ink tracking-[-0.03em] truncate">
                  {bundle.title}
                </h1>
                <span className="text-xs font-mono text-saffron font-medium">
                  · {bundle.category || 'Developer Tools'}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-achromatic-muted mb-2">
                <Link
                  href={`/publishers/${publisher}`}
                  className="text-achromatic-ink hover:text-saffron font-medium transition underline-offset-2 hover:underline"
                >
                  @{publisher}
                </Link>
                {bundle.forkedFromId && (
                  <span className="flex items-center gap-1 text-[11px] text-achromatic-muted">
                    · <GitFork className="w-3 h-3" /> forked from {bundle.forkedFromTitle || 'bundle'}
                  </span>
                )}
                <span>·</span>
                <span>{new Date(bundle.createdAt).toLocaleDateString()}</span>
              </div>

              <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-2xl leading-relaxed">
                {bundle.shortDescription || bundle.description || 'Multi-tool CoWork bundle.'}
              </p>

              {/* Included MCPs */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {mcpsList.map((mcpSlug, idx) => (
                  <Link
                    key={`${mcpSlug || 'mcp'}-${idx}`}
                    href={`/cowork/mcp/${mcpSlug}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-achromatic-border bg-achromatic-surface hover:border-saffron/40 text-xs font-mono text-achromatic-ink transition"
                  >
                    {getMcpIcon(mcpSlug, 'w-3.5 h-3.5')}
                    <span>{mcpSlug}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Side Buttons */}
          <div className="grid grid-cols-2 gap-2 shrink-0 sm:min-w-[260px]">
            <button
              type="button"
              onClick={handleForkBundle}
              disabled={isForking}
              className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer disabled:opacity-50 shadow-xs"
            >
              <GitFork className="w-3.5 h-3.5" />
              <span>{isForking ? 'Forking...' : 'Fork'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSave}
              className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-medium transition cursor-pointer ${
                isSaved
                  ? 'bg-saffron/10 border-saffron/40 text-saffron'
                  : 'border-achromatic-border bg-achromatic-surface text-achromatic-ink hover:border-achromatic-ink'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
              <span className="text-[10px] text-achromatic-muted">({savesCount})</span>
            </button>

            <button
              type="button"
              onClick={copyCliCommand}
              className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
            >
              {copiedCli ? (
                <>
                  <Check className="w-3.5 h-3.5 text-saffron" />
                  <span className="text-saffron">Copied CLI</span>
                </>
              ) : (
                <>
                  <Terminal className="w-3.5 h-3.5 text-saffron" />
                  <span>Copy CLI</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={copyAiPrompt}
              className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-saffron/40 text-achromatic-ink text-xs font-mono font-medium transition cursor-pointer"
              title="Copy prompt to configure this bundle in Cursor, Claude, Antigravity, or VS Code"
            >
              {copiedAiPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5 text-saffron" />
                  <span className="text-saffron">Copied</span>
                </>
              ) : (
                <>
                  <Code2 className="w-3.5 h-3.5 text-saffron" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 border-b border-achromatic-border overflow-x-auto no-scrollbar mt-4">
          {[
            { id: 'overview' as const, label: 'Overview & Guide' },
            { id: 'script' as const, label: 'Code Mode Sandbox' },
            { id: 'install' as const, label: 'IDE Configuration' },
            { id: 'versions' as const, label: 'Versions & Changelog' },
            { id: 'reviews' as const, label: `Reviews (${reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-mono font-medium transition cursor-pointer border-b-2 whitespace-nowrap -mb-[1px] ${
                activeTab === tab.id
                  ? 'border-saffron text-saffron'
                  : 'border-transparent text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="py-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-3">
                    Bundle Documentation
                  </h3>
                  <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed whitespace-pre-line">
                    {bundle.description || bundle.shortDescription}
                  </div>
                </div>

                {bundle.systemInstructions && (
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-3">
                      Compiled System Instructions
                    </h3>
                    <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink leading-relaxed">
                      {bundle.systemInstructions}
                    </div>
                  </div>
                )}

                {useCases.length > 0 && (
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-3">
                      Example Use Cases
                    </h3>
                    <ul className="space-y-2">
                      {useCases.map((uc, i) => (
                        <li
                          key={i}
                          className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-sans text-achromatic-ink flex items-start gap-2"
                        >
                          <span className="text-saffron shrink-0">•</span>
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Sidebar Specifications */}
              <div className="space-y-6">
                <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4 text-xs font-mono">
                  <h4 className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] border-b border-achromatic-border pb-2">
                    Bundle Meta
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Version:</span>
                    <strong className="text-achromatic-ink">v{bundle.version || '1.0.0'}</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Braided MCPs:</span>
                    <strong className="text-achromatic-ink">{mcpsList.length}</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Views:</span>
                    <span className="text-achromatic-ink">{bundle.viewsCount || 0}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Saves:</span>
                    <span className="text-achromatic-ink">{savesCount}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Rating:</span>
                    <span className="text-achromatic-ink font-semibold flex items-center gap-1">
                      {(bundle.ratingAvg || 5.0).toFixed(1)} / 5 <span className="text-achromatic-muted text-[10px]">({bundle.ratingCount || 0})</span>
                    </span>
                  </div>

                  {envList.length > 0 && (
                    <div className="pt-2 border-t border-achromatic-border">
                      <span className="text-achromatic-muted block mb-1.5">Required Environment Keys:</span>
                      <div className="space-y-1">
                        {envList.map((k) => (
                          <div key={k} className="p-1.5 rounded bg-achromatic-bg font-mono text-[10px] text-achromatic-ink">
                            <code>{k}</code>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CODE MODE SCRIPT */}
          {activeTab === 'script' && (
            <div className="space-y-4 max-w-4xl">
              <div>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-achromatic-ink mb-1">
                  QuickJS Code Mode Engine
                </h3>
                <p className="font-sans text-xs text-achromatic-muted">
                  The compiled execution script executed inside the isolated sandbox when triggered by an LLM in 1 turn.
                </p>
              </div>

              <div className="rounded-2xl border border-achromatic-border bg-black/90 p-5 font-mono text-xs text-white overflow-x-auto">
                <pre className="text-emerald-300">
                  <code>{`// Splice Loom Bundle: ${bundle.title}
// Braided MCPs: ${mcpsList.join(', ')}
export default async function run({ ${mcpsList.join(', ')}, log }) {
  log("Initializing multi-MCP cross-API session...");
  
  // Isolated QuickJS memory space handles intermediate data filtering
  // Zero token leakage back to LLM context window
  return {
    success: true,
    bundle: "${bundle.slug || bundle.id}",
    executedAt: new Date().toISOString()
  };
}`}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: INSTALLATION & IDE CONFIG */}
          {activeTab === 'install' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-achromatic-ink mb-1">
                  Add Bundle to Your Coding Agent
                </h3>
                <p className="font-sans text-xs text-achromatic-muted">
                  Use this bundle in Cursor, Claude Desktop, Google Antigravity, or VS Code.
                </p>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {[
                  { id: 'cursor' as const, label: 'Cursor' },
                  { id: 'claude' as const, label: 'Claude' },
                  { id: 'antigravity' as const, label: 'Antigravity' },
                  { id: 'vscode' as const, label: 'VS\u00A0Code' },
                ].map((ide) => (
                  <button
                    key={ide.id}
                    type="button"
                    onClick={() => setActiveIde(ide.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap shrink-0 transition cursor-pointer border ${
                      activeIde === ide.id
                        ? 'bg-achromatic-ink text-achromatic-bg border-achromatic-ink font-semibold'
                        : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
                    }`}
                  >
                    {ide.label}
                  </button>
                ))}
              </div>

              <div className="relative rounded-2xl border border-achromatic-border bg-black/90 text-white p-5 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-white/50 text-[11px]">
                  <span>{activeIde.toUpperCase()} MCP Configuration</span>
                  <button
                    type="button"
                    onClick={copyIdeConfig}
                    className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition cursor-pointer"
                  >
                    {copiedIde ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy JSON</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="overflow-x-auto text-emerald-300">
                  <code>{ideConfigs[activeIde]}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 4: VERSIONS & CHANGELOG */}
          {activeTab === 'versions' && (
            <div className="space-y-4 max-w-2xl">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
                Version History
              </h3>
              <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-achromatic-ink">
                    v{bundle.version || '1.0.0'} (Latest)
                  </span>
                  <span className="text-[11px] font-mono text-achromatic-muted">
                    {new Date(bundle.updatedAt || bundle.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="font-sans text-xs text-achromatic-muted">
                  {bundle.changelog || 'Initial public release of this Splice Bundle.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: REVIEWS & RATINGS */}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl">
              <ItemReviewsSection
                itemType="bundle"
                itemId={bundle.id}
                initialReviews={reviews}
                averageRating={bundle.ratingAvg}
                totalRatings={bundle.ratingCount}
              />
            </div>
          )}
        </div>
      </div>

      <ReportAbuseModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        itemType="bundle"
        itemId={bundle.id}
        itemTitle={bundle.title}
      />
    </div>
  );
}
