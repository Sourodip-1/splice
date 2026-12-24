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
  ExternalLink,
  Github,
  BookOpen,
  Globe,
  Terminal,
  Flag,
  Cpu,
  Layers,
  Code2,
  Share2,
  Pencil
} from 'lucide-react';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { ItemReviewsSection } from '@/components/marketplace/ItemReviewsSection';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';
import { buildCliCommand, buildIdeConfig, deriveInstallSpec, ideConfigPath } from '@/lib/mcp-install';
import { ReportAbuseModal } from '@/components/marketplace/ReportAbuseModal';
import { SpliceLoader } from '@/components/SpliceLoader';
import { useAuth } from '@/context/AuthContext';
import type { DbMarketplaceMcp, DbReview } from '@splice-mcp/store';

interface McpDetailPageProps {
  params: Promise<{ slug: string }>;
}

type TabKey = 'overview' | 'tools' | 'install' | 'versions' | 'reviews';

export default function McpDetailPage({ params }: McpDetailPageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [mcp, setMcp] = useState<DbMarketplaceMcp | null>(null);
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
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);

  useEffect(() => {
    async function loadMcp() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/marketplace/mcps/${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          setMcp(data.mcp);
          setReviews(data.reviews || []);
          setIsSaved(Boolean(data.isSaved));
          setSavesCount(data.mcp?.savesCount || 0);
        } else {
          setError('MCP server not found in the community catalog.');
        }
      } catch (err) {
        setError('Network error loading MCP details.');
      } finally {
        setIsLoading(false);
      }
    }
    loadMcp();
  }, [slug]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }
    if (!mcp || isSaving) return;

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
        body: JSON.stringify({ itemType: 'mcp', itemId: mcp.id }),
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

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <SpliceLoader className="w-12 h-12" />
          <p className="font-mono text-xs text-achromatic-muted">Loading MCP specifications...</p>
        </div>
      </div>
    );
  }

  if (error || !mcp) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-4">
          <h2 className="font-editorial text-2xl text-achromatic-ink">MCP Not Found</h2>
          <p className="font-sans text-xs text-achromatic-muted">{error || 'This MCP could not be located.'}</p>
          <Link
            href="/store"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink hover:border-achromatic-ink"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Marketplace</span>
          </Link>
        </div>
      </div>
    );
  }

  const publisher = mcp.publisherUsername || mcp.publisherName || 'splice';
  const manifest = mcp.manifest || {};
  const tools = Array.isArray(manifest.tools)
    ? manifest.tools
    : Array.isArray(manifest.capabilities?.tools)
      ? manifest.capabilities.tools
      : [];
  const transports = Array.isArray(mcp.transports) && mcp.transports.length > 0
    ? mcp.transports
    : [manifest.transport || 'stdio'];

  // Install instructions are derived from the submitted manifest, not hardcoded.
  const installSpec = deriveInstallSpec(manifest, mcp.slug);
  const requiredEnv = installSpec.requiredEnv;
  const cliCommand = buildCliCommand(installSpec, mcp.slug);

  const ideConfigs: Record<string, string> = {
    cursor: buildIdeConfig(installSpec, mcp.slug, 'cursor'),
    claude: buildIdeConfig(installSpec, mcp.slug, 'claude'),
    antigravity: buildIdeConfig(installSpec, mcp.slug, 'antigravity'),
    vscode: buildIdeConfig(installSpec, mcp.slug, 'vscode'),
  };

  const copyIdeConfig = () => {
    navigator.clipboard.writeText(ideConfigs[activeIde]);
    setCopiedIde(true);
    setTimeout(() => setCopiedIde(false), 2000);
  };

  const copyCliCommand = () => {
    const cli = cliCommand;
    navigator.clipboard.writeText(cli);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
    dispatchEnvSetupGuide({
      slug: mcp.slug,
      title: mcp.name,
      cli,
      requiredEnv: getRequiredEnvVars(
        mcp.slug,
        (mcp.manifest as any)?.auth?.requiredEnv || (mcp.manifest as any)?.requiredEnv
      ),
    });
  };

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-achromatic-border">
          <Link
            href="/store"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Marketplace</span>
            <span>/</span>
            <span className="text-achromatic-ink font-semibold">{mcp.name}</span>
          </Link>

          <div className="flex items-center gap-2">
            {user?.id && mcp.userId === user.id && (
              <Link
                href={`/dashboard/mcps/${mcp.slug}/edit`}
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

        {/* MCP Hero Header */}
        <div className="py-8 flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-achromatic-border">
          <div className="flex items-start gap-4 sm:gap-5 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-center shrink-0 p-3 shadow-2xs">
              <McpLogo
                logoUrl={mcp.logoUrl}
                slug={mcp.slug}
                name={mcp.name}
                className="w-10 h-10 sm:w-12 sm:h-12"
                iconClassName="w-10 h-10 sm:w-12 sm:h-12"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-achromatic-ink tracking-[-0.03em] truncate">
                  {mcp.name}
                </h1>
                <span className="text-xs font-mono text-saffron font-medium">
                  · {mcp.category || 'Developer Tools'}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-achromatic-muted mb-2">
                <Link
                  href={`/publishers/${publisher}`}
                  className="text-achromatic-ink hover:text-saffron font-medium transition underline-offset-2 hover:underline"
                >
                  @{publisher}
                </Link>
                <span>·</span>
                <span>{new Date(mcp.createdAt).toLocaleDateString()}</span>
              </div>

              <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-2xl leading-relaxed">
                {mcp.shortDescription || mcp.description || 'Model Context Protocol specification and tooling server.'}
              </p>

              {/* External Links */}
              {(mcp.githubUrl || mcp.docsUrl || mcp.websiteUrl) && (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {mcp.githubUrl && (
                    <a
                      href={mcp.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink"
                    >
                      <Github className="w-3 h-3" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {mcp.docsUrl && (
                    <a
                      href={mcp.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Docs</span>
                    </a>
                  )}
                  {mcp.websiteUrl && (
                    <a
                      href={mcp.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Website</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Action Side Buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col items-stretch gap-2.5 shrink-0 min-w-[180px]">
            <button
              type="button"
              onClick={handleToggleSave}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono font-medium transition cursor-pointer ${
                isSaved
                  ? 'bg-saffron/10 border-saffron/40 text-saffron'
                  : 'border-achromatic-border bg-achromatic-surface text-achromatic-ink hover:border-achromatic-ink'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved in Library' : 'Save to Library'}</span>
              <span className="text-[10px] text-achromatic-muted ml-1">({savesCount})</span>
            </button>

            <button
              type="button"
              onClick={copyCliCommand}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
            >
              {copiedCli ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Command Copied</span>
                </>
              ) : (
                <>
                  <Terminal className="w-3.5 h-3.5 text-saffron" />
                  <span>Copy Add Command</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 border-b border-achromatic-border overflow-x-auto no-scrollbar mt-6">
          {[
            { id: 'overview' as const, label: 'Overview' },
            { id: 'tools' as const, label: `Tools & Schemas (${tools.length})` },
            { id: 'install' as const, label: 'IDE Configuration' },
            { id: 'versions' as const, label: 'Versions & Releases' },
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
                    About this MCP
                  </h3>
                  <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed whitespace-pre-line">
                    {mcp.description || mcp.shortDescription || 'No detailed README provided by publisher.'}
                  </div>
                </div>

                {/* Compatibility Matrix */}
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-3">
                    IDE &amp; Client Compatibility
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Cursor', 'Claude Desktop', 'Google Antigravity', 'VS Code'].map((ide) => (
                      <div
                        key={ide}
                        className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-center"
                      >
                        <div className="w-2 h-2 rounded-full bg-emerald-500 mx-auto mb-1.5" />
                        <span className="font-mono text-xs font-bold text-achromatic-ink">{ide}</span>
                        <p className="font-mono text-[10px] text-achromatic-muted mt-0.5">Compatible</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Meta */}
              <div className="space-y-6">
                <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4 text-xs font-mono">
                  <h4 className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] border-b border-achromatic-border pb-2">
                    Server Specifications
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Version:</span>
                    <strong className="text-achromatic-ink">v{mcp.version || '1.0.0'}</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Transports:</span>
                    <span className="text-achromatic-ink">{transports.join(', ')}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Total Tools:</span>
                    <strong className="text-achromatic-ink">{tools.length}</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Total Views:</span>
                    <span className="text-achromatic-ink">{mcp.viewsCount || 0}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Total Saves:</span>
                    <span className="text-achromatic-ink">{savesCount}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-achromatic-muted">Community Rating:</span>
                    <span className="text-achromatic-ink font-semibold flex items-center gap-1">
                      {mcp.ratingCount > 0 ? (
                        <>
                          {Number(mcp.ratingAvg).toFixed(1)} / 5{' '}
                          <span className="text-achromatic-muted text-[10px]">({mcp.ratingCount})</span>
                        </>
                      ) : (
                        <span className="text-achromatic-muted font-normal">Not rated yet</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TOOLS & SCHEMAS */}
          {activeTab === 'tools' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-mono text-achromatic-muted">
                  Inspected capabilities ({tools.length} exposed tools)
                </p>
              </div>

              {tools.length === 0 ? (
                <div className="p-8 text-center rounded-2xl border border-dashed border-achromatic-border text-xs font-mono text-achromatic-muted">
                  No individual tools extracted from manifest.
                </div>
              ) : (
                tools.map((tool: any, idx: number) => {
                  const toolName = tool.name || tool.toolName || `tool_${idx}`;
                  const desc = tool.description || 'No description provided';
                  const params = tool.inputSchema?.properties || tool.parameters?.properties || {};

                  return (
                    <div
                      key={`${toolName}-${idx}`}
                      className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-saffron bg-saffron/10 px-2 py-0.5 rounded border border-saffron/20">
                          {toolName}
                        </span>
                        <span className="text-[10px] font-mono text-achromatic-muted">
                          {Object.keys(params).length} parameters
                        </span>
                      </div>

                      <p className="font-sans text-xs text-achromatic-ink leading-relaxed">
                        {desc}
                      </p>

                      {Object.keys(params).length > 0 && (
                        <div className="pt-2 border-t border-achromatic-border">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-achromatic-muted block mb-1.5">
                            Parameters
                          </span>
                          <div className="space-y-1.5">
                            {Object.entries(params).map(([paramName, paramInfo]: [string, any]) => (
                              <div
                                key={paramName}
                                className="flex items-baseline gap-2 font-mono text-[11px] bg-achromatic-bg p-2 rounded-lg"
                              >
                                <code className="text-achromatic-ink font-semibold">{paramName}</code>
                                <span className="text-[10px] text-achromatic-muted">
                                  ({paramInfo?.type || 'string'})
                                </span>
                                {paramInfo?.description && (
                                  <span className="text-achromatic-muted font-sans text-[11px] truncate">
                                    — {paramInfo.description}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 3: INSTALLATION & IDE CONFIG */}
          {activeTab === 'install' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-achromatic-ink mb-1">
                  1-Click IDE Configuration
                </h3>
                <p className="font-sans text-xs text-achromatic-muted">
                  Copy and paste this snippet directly into your editor&apos;s MCP config file.
                </p>
              </div>

              {/* IDE Selector Pills */}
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

              {/* Config Code Box */}
              <div className="relative rounded-2xl border border-achromatic-border bg-black/90 text-white p-5 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-white/50 text-[11px]">
                  <span>
                    {ideConfigPath(activeIde)}
                  </span>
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

              {/* CLI Command */}
              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono text-achromatic-muted block">Or via CLI</span>
                  <code className="text-xs font-mono text-achromatic-ink break-all">{cliCommand}</code>
                </div>
                <button
                  type="button"
                  onClick={copyCliCommand}
                  className="px-3 py-1.5 rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
                >
                  {copiedCli ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: VERSIONS & CHANGELOG */}
          {activeTab === 'versions' && (
            <div className="space-y-4 max-w-2xl">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
                Release History
              </h3>
              <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-achromatic-ink">
                    v{mcp.version || '1.0.0'} (Latest)
                  </span>
                  <span className="text-[11px] font-mono text-achromatic-muted">
                    {new Date(mcp.updatedAt || mcp.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="font-sans text-xs text-achromatic-muted">
                  {mcp.description
                    ? mcp.description.slice(0, 280)
                    : 'Published MCP specification with structured tool schemas.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: REVIEWS & RATINGS */}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl">
              <ItemReviewsSection
                itemType="mcp"
                itemId={mcp.id}
                initialReviews={reviews}
                averageRating={mcp.ratingAvg}
                totalRatings={mcp.ratingCount}
              />
            </div>
          )}
        </div>
      </div>

      {/* Report Modal */}
      <ReportAbuseModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        itemType="mcp"
        itemId={mcp.id}
        itemTitle={mcp.name}
      />
    </div>
  );
}
