'use client';

import React, { useState, useEffect } from 'react';
import { Check, Copy, X, Flag, MessageSquare, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@splice-mcp/core';
import type { DbReview } from '@splice-mcp/store';
import { getMcpIcon } from './svg/McpBrandIcons';
import { ItemReviewsSection } from '@/components/marketplace/ItemReviewsSection';
import { ReportAbuseModal } from '@/components/marketplace/ReportAbuseModal';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

export type DetailItem =
  | { type: 'splice'; data: SpliceBundle }
  | { type: 'community'; data: CommunityMcp };

export function McpDetailDrawer({
  item,
  onClose,
}: {
  item: DetailItem | null;
  onClose: () => void;
}) {
  const [activeIde, setActiveIde] = useState<'cursor' | 'claude' | 'antigravity' | 'vscode'>('cursor');
  const [drawerTab, setDrawerTab] = useState<'config' | 'reviews'>('config');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reviews, setReviews] = useState<DbReview[]>([]);
  const [resolvedId, setResolvedId] = useState<string>('');
  const [ratingAvg, setRatingAvg] = useState<number>(0);
  const [ratingCount, setRatingCount] = useState<number>(0);

  // Fetch live ratings & reviews for the selected MCP
  useEffect(() => {
    if (!item) return;
    const isSpliceItem = item.type === 'splice';
    const raw = isSpliceItem ? (item.data as SpliceBundle).name : (item.data as CommunityMcp).slug;
    const cleanSlug = raw.replace(/^[@/]/, '');
    setDrawerTab('config');
    setResolvedId(`mcp_${cleanSlug}`);
    setReviews([]);
    setRatingAvg(0);
    setRatingCount(0);

    fetch(`/api/marketplace/mcps/${encodeURIComponent(cleanSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload?.mcp?.id) {
          setResolvedId(payload.mcp.id);
          setRatingAvg(Number(payload.mcp.ratingAvg || 0));
          setRatingCount(Number(payload.mcp.ratingCount || 0));
        }
        if (Array.isArray(payload?.reviews)) {
          setReviews(payload.reviews);
        }
      })
      .catch(() => {});
  }, [item]);

  // Lock background scroll (standard DOM & Lenis) while modal is open
  useEffect(() => {
    if (!item) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.stop();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      if (lenis) {
        lenis.start();
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isSplice = item.type === 'splice';
  const data = item.data;

  const title = data.title;
  const rawSlug = isSplice ? (data as SpliceBundle).name : (data as CommunityMcp).slug;
  const slug = rawSlug.replace(/^[@/]/, '');
  const description =
    data.description ||
    (isSplice ? `Splice Code Mode MCP for ${title}` : 'Community Model Context Protocol server');
  const category = isSplice ? 'Thin Splice' : (data as CommunityMcp).category || 'Ecosystem';
  const installCmd = isSplice
    ? `npx @splice-mcp/splice serve ${slug}`
    : (data as CommunityMcp).installCmd || `npx -y ${slug}`;
  const cliInjectionCmd = `npx @splice-mcp/splice add ${slug}`;

  // JSON Config by IDE
  const getIdeConfig = () => {
    const isCommunityWrapped = !isSplice;
    const args = isCommunityWrapped
      ? ['-y', '@splice-mcp/splice', 'wrap', ...installCmd.split(' ')]
      : ['-y', '@splice-mcp/splice', 'serve', slug];

    if (activeIde === 'cursor' || activeIde === 'claude') {
      return JSON.stringify(
        {
          mcpServers: {
            [slug]: {
              command: 'npx',
              args,
            },
          },
        },
        null,
        2
      );
    }

    if (activeIde === 'antigravity') {
      return JSON.stringify(
        {
          mcp: {
            servers: {
              [slug]: {
                command: 'npx',
                args,
              },
            },
          },
        },
        null,
        2
      );
    }

    // VS Code
    return JSON.stringify(
      {
        'mcp.servers': {
          [slug]: {
            command: 'npx',
            args,
          },
        },
      },
      null,
      2
    );
  };

  const currentCode = getIdeConfig();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyCliInjection = () => {
    navigator.clipboard.writeText(cliInjectionCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
    dispatchEnvSetupGuide({
      slug,
      title,
      cli: cliInjectionCmd,
      requiredEnv: getRequiredEnvVars(slug),
    });
  };

  const handleCopyAiPrompt = () => {
    const prompt = `Add and configure the @splice-mcp/splice MCP server for "${title}" (${slug}).\nCommand: ${installCmd}\nThis compiles the API into 3 lean Code Mode tools (search, describe, execute) strictly under 1,500 tokens.`;
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="mcp-detail-drawer-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm select-none overscroll-contain"
          onClick={onClose}
          onWheel={(e) => e.stopPropagation()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl rounded-2xl border border-achromatic-border bg-achromatic-surface text-achromatic-ink shadow-2xl p-5 sm:p-6 space-y-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl p-1.5 border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                  {getMcpIcon(slug, 'w-6 h-6')}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-sans font-medium text-base sm:text-lg tracking-tight text-achromatic-ink">
                      {title}
                    </h2>
                    <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-md border border-achromatic-border bg-achromatic-bg text-achromatic-muted">
                      {category}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-achromatic-muted">@{slug}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsReportOpen(true)}
                  className="inline-flex h-8 items-center gap-1.5 px-2.5 rounded-lg border border-achromatic-border bg-achromatic-bg text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink hover:border-achromatic-ink/30 transition active:scale-[0.96] cursor-pointer"
                  title="Report this MCP"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Report</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-achromatic-border bg-achromatic-bg text-achromatic-muted hover:text-achromatic-ink hover:border-achromatic-ink/30 transition active:scale-[0.96] cursor-pointer"
                  title="Close"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-[13px] text-achromatic-muted leading-relaxed line-clamp-2">
              {description}
            </p>

            {/* Drawer Section Switcher: Setup & Config vs. Reviews & Rating */}
            <div className="flex items-center justify-between gap-2 border-b border-achromatic-border pb-3">
              <div className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-achromatic-border bg-achromatic-bg">
                <button
                  type="button"
                  onClick={() => setDrawerTab('config')}
                  className={`px-3 py-1 text-[11px] font-medium rounded-md transition cursor-pointer ${
                    drawerTab === 'config'
                      ? 'bg-achromatic-elevated text-achromatic-ink'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  Setup &amp; Config
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab('reviews')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium rounded-md transition cursor-pointer ${
                    drawerTab === 'reviews'
                      ? 'bg-achromatic-elevated text-achromatic-ink'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>Reviews ({reviews.length || ratingCount})</span>
                </button>
              </div>

              <div className="text-[11px] font-mono text-achromatic-muted">
                Score:{' '}
                <strong className="text-achromatic-ink">
                  {ratingCount > 0 ? ratingAvg.toFixed(1) : '—'}
                </strong>{' '}
                / 5.0
              </div>
            </div>

            {drawerTab === 'config' ? (
              <>
                {/* IDE Selector Tabs */}
                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-achromatic-muted shrink-0">
                      IDE Configuration
                    </span>
                    <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-achromatic-border bg-achromatic-bg shrink-0 overflow-x-auto no-scrollbar">
                      {(['cursor', 'claude', 'antigravity', 'vscode'] as const).map((ide) => (
                        <button
                          key={ide}
                          type="button"
                          onClick={() => setActiveIde(ide)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap shrink-0 transition cursor-pointer select-none ${
                            activeIde === ide
                              ? 'bg-achromatic-elevated text-achromatic-ink'
                              : 'text-achromatic-muted hover:text-achromatic-ink'
                          }`}
                        >
                          {ide === 'vscode'
                            ? 'VS\u00A0Code'
                            : ide === 'claude'
                              ? 'Claude'
                              : ide === 'antigravity'
                                ? 'Antigravity'
                                : 'Cursor'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Code Block with One-Click Copy */}
                  <div className="relative rounded-xl border border-achromatic-border bg-achromatic-bg p-3.5 font-mono text-[11.5px] leading-relaxed">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-md border border-achromatic-border bg-achromatic-surface text-[10.5px] text-achromatic-muted hover:text-achromatic-ink hover:border-achromatic-ink/30 transition active:scale-[0.96] cursor-pointer"
                    >
                      {copiedCode ? (
                        <Check className="h-3 w-3 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                    <pre className="text-achromatic-ink max-h-40 overflow-y-auto overflow-x-auto pr-16 scrollbar-thin">
                      <code>{currentCode}</code>
                    </pre>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between gap-2.5 pt-3 border-t border-achromatic-border">
                  <button
                    type="button"
                    onClick={handleCopyCliInjection}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-[9px] border border-achromatic-border bg-achromatic-elevated px-4 py-2 text-[12px] font-medium text-achromatic-ink transition-all hover:border-achromatic-ink/25 active:scale-[0.97] cursor-pointer"
                  >
                    <Terminal className="h-3.5 w-3.5 text-achromatic-muted" />
                    <span>{copiedCli ? 'Copied CLI Injection' : 'Copy CLI Injection'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyAiPrompt}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-[9px] bg-achromatic-ink px-4 py-2 text-[12px] font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.97] cursor-pointer"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied Prompt</span>
                      </>
                    ) : (
                      <span>Copy Prompt for AI</span>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="max-h-[55vh] overflow-y-auto pr-1">
                <ItemReviewsSection
                  itemType="mcp"
                  itemId={resolvedId || `mcp_${slug}`}
                  initialReviews={reviews}
                  averageRating={ratingAvg}
                  totalRatings={ratingCount}
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <ReportAbuseModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        itemType="mcp"
        itemId={resolvedId || `mcp_${slug}`}
        itemTitle={title}
      />
    </>
  );
}

export default McpDetailDrawer;
