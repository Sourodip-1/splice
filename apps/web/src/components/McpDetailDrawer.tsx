'use client';

import React, { useState, useEffect } from 'react';
import { Check, Copy, X, Flag, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@splice-mcp/core';
import type { DbReview } from '@splice-mcp/store';
import { getMcpIcon } from './svg/McpBrandIcons';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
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
  const description = data.description || (isSplice ? `Splice Code Mode MCP for ${title}` : 'Community Model Context Protocol server');
  const category = isSplice ? 'Thin Splice' : ((data as CommunityMcp).category || 'Ecosystem');
  const installCmd = isSplice ? `npx @splice-mcp/splice serve ${slug}` : ((data as CommunityMcp).installCmd || `npx -y ${slug}`);
  const cliInjectionCmd = `npx @splice-mcp/splice add ${slug}`;

  // JSON Config by IDE
  const getIdeConfig = () => {
    const isCommunityWrapped = !isSplice;
    const args = isCommunityWrapped
      ? ['-y', '@splice-mcp/splice', 'wrap', ...installCmd.split(' ')]
      : ['-y', '@splice-mcp/splice', 'serve', slug];

    if (activeIde === 'cursor') {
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

    if (activeIde === 'claude') {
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
        "mcp.servers": {
          [slug]: {
            command: "npx",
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
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 dark:bg-black/85 select-none overscroll-contain"
        onClick={onClose}
        onWheel={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl rounded-2xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#121212] text-[#141413] dark:text-[#F5F5F4] shadow-2xl p-5 sm:p-6 space-y-3 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl p-1.5 border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#1A1A1A] flex items-center justify-center shrink-0 shadow-xs">
                {getMcpIcon(slug, 'w-6 h-6')}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-sans font-bold text-base sm:text-lg text-[#141413] dark:text-[#F5F5F4]">
                    {title}
                  </h2>
                  <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#1A1A1A] text-[#57554F] dark:text-[#A1A1AA]">
                    {category}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-[#71717A]">@{slug}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsReportOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#1A1A1A] text-[11px] font-mono text-[#57554F] dark:text-[#A1A1AA] hover:text-red-500 hover:border-red-500/40 transition cursor-pointer"
                title="Report this MCP"
              >
                <Flag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Report</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#1A1A1A] text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] transition cursor-pointer"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-[#57554F] dark:text-[#A1A1AA] leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Drawer Section Switcher: Setup & Config vs. Reviews & Rating */}
          <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD5] dark:border-[#222222] pb-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#1A1A1A]">
              <button
                type="button"
                onClick={() => setDrawerTab('config')}
                className={`px-3 py-1 text-[11px] font-mono rounded-md transition cursor-pointer ${
                  drawerTab === 'config'
                    ? 'bg-[#141413] dark:bg-[#F5F5F4] text-white dark:text-[#141413] font-semibold'
                    : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4]'
                }`}
              >
                Setup &amp; Config
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab('reviews')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono rounded-md transition cursor-pointer ${
                  drawerTab === 'reviews'
                    ? 'bg-[#141413] dark:bg-[#F5F5F4] text-white dark:text-[#141413] font-semibold'
                    : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4]'
                }`}
              >
                <MessageSquare className="w-3 h-3" />
                <span>Reviews ({reviews.length || ratingCount})</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-[#57554F] dark:text-[#A1A1AA]">
              Score:{' '}
              <strong className="text-saffron">
                {ratingCount > 0 ? ratingAvg.toFixed(1) : '—'}
              </strong>{' '}
              / 5.0
            </div>
          </div>

          {drawerTab === 'config' ? (
            <>
              {/* IDE Selector Tabs */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#57554F] dark:text-[#A1A1AA] text-xs font-semibold shrink-0">IDE Configuration</span>
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#1A1A1A] shrink-0 overflow-x-auto no-scrollbar">
                    {(['cursor', 'claude', 'antigravity', 'vscode'] as const).map((ide) => (
                      <button
                        key={ide}
                        type="button"
                        onClick={() => setActiveIde(ide)}
                        className={`px-2.5 py-1 text-[11px] font-mono rounded-md whitespace-nowrap shrink-0 transition cursor-pointer select-none ${
                          activeIde === ide
                            ? 'bg-[#141413] dark:bg-[#F5F5F4] text-white dark:text-[#141413] font-semibold shadow-xs'
                            : 'text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4]'
                        }`}
                      >
                        {ide === 'vscode' ? 'VS\u00A0Code' : ide === 'claude' ? 'Claude' : ide === 'antigravity' ? 'Antigravity' : 'Cursor'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Code Block with One-Click Copy & Compact Max Height */}
                <div className="relative rounded-xl border border-[#E5DFD5] dark:border-[#222222] bg-[#FAF9F6] dark:bg-[#161616] p-3 font-mono text-[11px] leading-relaxed">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 px-2 py-1 rounded border border-[#E5DFD5] dark:border-[#262626] bg-white dark:bg-[#202020] text-[10px] text-[#57554F] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F5F5F4] transition cursor-pointer shadow-xs"
                  >
                    {copiedCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                  <pre className="text-[#141413] dark:text-[#E4E4E7] max-h-36 sm:max-h-40 overflow-y-auto overflow-x-auto pr-16 scrollbar-thin">
                    <code>{currentCode}</code>
                  </pre>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#E5DFD5] dark:border-[#222222]">
                <BinduMorphButton onClick={handleCopyCliInjection}>
                  {copiedCli ? 'Copied CLI Injection' : 'Copy CLI Injection'}
                </BinduMorphButton>

                <LotusButton onClick={handleCopyAiPrompt} className="btn-lotus-compact text-xs">
                  {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt for AI'}
                </LotusButton>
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
      </div>

      <ReportAbuseModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        itemType="mcp"
        itemId={resolvedId || `mcp_${slug}`}
        itemTitle={title}
      />
    </AnimatePresence>
  );
}

export default McpDetailDrawer;
