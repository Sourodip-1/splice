'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bookmark, Check, Copy, Layers } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import { useAuth } from '@/context/AuthContext';
import type { DbMarketplaceBundle } from '@splice-mcp/store';
import type { BentoVariant } from '@/components/bento/DynamicBentoGrid';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

interface MarketplaceBundleCardProps {
  bundle: DbMarketplaceBundle;
  isSavedInitial?: boolean;
  onToggleSave?: (id: string, saved: boolean) => void;
  variant?: BentoVariant;
}

export function MarketplaceBundleCard({
  bundle,
  isSavedInitial = false,
  onToggleSave,
  variant = 'compact',
}: MarketplaceBundleCardProps) {
  const { isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedBar, setCopiedBar] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleSaveToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      window.location.href = `/login?redirect=/cowork/bundle/${bundle.id}`;
      return;
    }

    if (isSaving) return;
    setIsSaving(true);
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);

    try {
      const res = await fetch('/api/marketplace/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType: 'bundle', itemId: bundle.id }),
      });
      if (res.ok) {
        const data = await res.json();
        setIsSaved(data.saved);
        onToggleSave?.(bundle.id, data.saved);
      } else {
        setIsSaved(!nextSaved);
      }
    } catch {
      setIsSaved(!nextSaved);
    } finally {
      setIsSaving(false);
    }
  };

  const cliCmd = `npx @splice-mcp/splice run ${bundle.slug || bundle.id}`;
  const mcpsList = Array.isArray(bundle.mcps) ? bundle.mcps : [];
  const resolvedEnv = getRequiredEnvVars(
    bundle.slug || bundle.id,
    Array.isArray(bundle.requiredEnv) ? bundle.requiredEnv : undefined,
    mcpsList
  );

  const copyCliCommand = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(cliCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
    dispatchEnvSetupGuide({
      slug: bundle.slug || bundle.id,
      title: bundle.title,
      cli: cliCmd,
      requiredEnv: resolvedEnv,
    });
  };

  const copyBarCommand = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(cliCmd);
    setCopiedBar(true);
    setTimeout(() => setCopiedBar(false), 1600);
    dispatchEnvSetupGuide({
      slug: bundle.slug || bundle.id,
      title: bundle.title,
      cli: cliCmd,
      requiredEnv: resolvedEnv,
    });
  };

  const publisherDisplay = bundle.publisherUsername || bundle.publisherName || 'splice';

  const copyPromptCommand = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const bundleSlug = bundle.slug || bundle.id;
    const promptText = `Add and configure the @splice-mcp/splice CoWork bundle "${bundle.title}" (${bundleSlug}).\nRun command: npx @splice-mcp/splice run ${bundleSlug}\nIncluded MCPs: ${mcpsList.join(', ')}.`;
    navigator.clipboard?.writeText(promptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const isFeatured = variant === 'featured';
  const isWide = variant === 'wide';
  const isTall = variant === 'tall';

  const visibleMcps = isFeatured
    ? mcpsList
    : isTall
      ? mcpsList.slice(0, 5)
      : mcpsList.slice(0, 3);
  const extraMcps = Math.max(0, mcpsList.length - visibleMcps.length);

  const commandBar = (
    <button
      type="button"
      onClick={copyBarCommand}
      className="group/cmd flex w-full items-center justify-between gap-2 border border-[#D4CFC4] dark:border-[#262626] hover:border-saffron/60 rounded-lg px-3 py-1.5 text-left font-mono text-[11px] bg-[#F4F1EA] dark:bg-[#141414] transition-colors cursor-pointer"
      title="Click to copy run command"
    >
      <span className="truncate text-[#111110] dark:text-[#F4F4F5]">{cliCmd}</span>
      {copiedBar ? (
        <Check className="w-3.5 h-3.5 text-saffron shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-[#52504A] dark:text-[#9CA3AF] shrink-0" />
      )}
    </button>
  );

  return (
    <div
      className={`group relative h-full flex flex-col justify-between rounded-2xl border bg-white dark:bg-[#0F0F0F] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 shadow-2xs hover:shadow-md overflow-hidden ${
        isFeatured
          ? 'p-5 border-[#C9C2B5] dark:border-[#2B2B2B] hover:border-saffron/55 shadow-xs'
          : 'p-4 sm:p-5 border-[#D4CFC4] dark:border-[#242424] hover:border-saffron/45'
      }`}
    >
      {isFeatured ? (
        /* 4-col (2/3 width) Side-by-Side Hero Bento Card */
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 h-full">
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Link href={`/cowork/bundle/${bundle.id}`} className="shrink-0" aria-label={bundle.title}>
                  <McpLogo
                    logoUrl={bundle.logoUrl}
                    slug={bundle.slug}
                    name={bundle.title}
                    className="w-5 h-5"
                    fallback={<Layers className="w-5 h-5 text-saffron shrink-0" />}
                  />
                </Link>
                <div className="min-w-0">
                  <Link href={`/cowork/bundle/${bundle.id}`} className="block">
                    <h3 className="font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-saffron transition truncate">
                      {bundle.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF] mt-0.5">
                    <Link href={`/publishers/${publisherDisplay}`} className="hover:text-saffron transition font-medium">
                      @{publisherDisplay}
                    </Link>
                    <span>·</span>
                    <span>{mcpsList.length} MCPs</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveToggle}
                disabled={isSaving}
                className={`p-1.5 rounded-lg transition cursor-pointer shrink-0 ${
                  isSaved ? 'text-saffron' : 'text-[#52504A] dark:text-[#9CA3AF] hover:text-[#111110] dark:hover:text-white'
                }`}
                title={isSaved ? 'Remove from saved' : 'Save bundle'}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link href={`/cowork/bundle/${bundle.id}`} className="block">
              <p className="font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] line-clamp-2 leading-relaxed">
                {bundle.shortDescription || 'Splice Bundle connecting multiple MCP tools into 1 turn.'}
              </p>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              {visibleMcps.map((mcpSlug) => (
                <Link
                  key={mcpSlug}
                  href={`/cowork/mcp/${mcpSlug}`}
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#3F3E39] dark:text-[#D4D4D8] hover:text-saffron transition"
                >
                  {getMcpIcon(mcpSlug, 'w-3.5 h-3.5')}
                  <span>{mcpSlug}</span>
                </Link>
              ))}
              {extraMcps > 0 && (
                <span className="font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF]">+{extraMcps}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-2.5 md:w-[270px] shrink-0 md:border-l md:border-[#E2DDD2] dark:md:border-[#222222] md:pl-5">
            {commandBar}
            <div className="flex items-center justify-between gap-2">
              <BinduMorphButton onClick={copyCliCommand}>
                {copiedCli ? 'Copied CLI' : 'Copy CLI'}
              </BinduMorphButton>
              <LotusButton onClick={copyPromptCommand} className="btn-lotus-compact text-xs">
                {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt'}
              </LotusButton>
            </div>
          </div>
        </div>
      ) : isWide ? (
        /* 3-col (1/2 width) Full-Width Top + Toolbar Bottom */
        <div className="flex flex-col justify-between h-full gap-3">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Link href={`/cowork/bundle/${bundle.id}`} className="shrink-0" aria-label={bundle.title}>
                  <McpLogo
                    logoUrl={bundle.logoUrl}
                    slug={bundle.slug}
                    name={bundle.title}
                    className="w-5 h-5"
                    fallback={<Layers className="w-5 h-5 text-saffron shrink-0" />}
                  />
                </Link>
                <div className="min-w-0">
                  <Link href={`/cowork/bundle/${bundle.id}`} className="block">
                    <h3 className="font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-saffron transition truncate">
                      {bundle.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF] mt-0.5">
                    <Link href={`/publishers/${publisherDisplay}`} className="hover:text-saffron transition font-medium">
                      @{publisherDisplay}
                    </Link>
                    <span>·</span>
                    <span>{mcpsList.length} MCPs</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveToggle}
                disabled={isSaving}
                className={`p-1.5 rounded-lg transition cursor-pointer shrink-0 ${
                  isSaved ? 'text-saffron' : 'text-[#52504A] dark:text-[#9CA3AF] hover:text-[#111110] dark:hover:text-white'
                }`}
                title={isSaved ? 'Remove from saved' : 'Save bundle'}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link href={`/cowork/bundle/${bundle.id}`} className="block">
              <p className="font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] line-clamp-2 leading-relaxed">
                {bundle.shortDescription || 'Splice Bundle connecting multiple MCP tools into 1 turn.'}
              </p>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {visibleMcps.map((mcpSlug) => (
                <Link
                  key={mcpSlug}
                  href={`/cowork/mcp/${mcpSlug}`}
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#3F3E39] dark:text-[#D4D4D8] hover:text-saffron transition"
                >
                  {getMcpIcon(mcpSlug, 'w-3.5 h-3.5')}
                  <span>{mcpSlug}</span>
                </Link>
              ))}
              {extraMcps > 0 && (
                <span className="font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF]">+{extraMcps}</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-2.5 border-t border-[#E2DDD2] dark:border-[#222222]">
            <div className="flex-1 min-w-0">{commandBar}</div>
            <div className="flex items-center gap-2 shrink-0">
              <BinduMorphButton onClick={copyCliCommand}>
                {copiedCli ? 'Copied' : 'Copy CLI'}
              </BinduMorphButton>
              <LotusButton onClick={copyPromptCommand} className="btn-lotus-compact text-xs">
                {copiedPrompt ? 'Copied' : 'Copy Prompt'}
              </LotusButton>
            </div>
          </div>
        </div>
      ) : (
        /* Tall (2x2) & Compact (2x1) Vertical Bento Layout */
        <>
          <div className={isTall ? 'space-y-3.5' : 'space-y-3'}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Link href={`/cowork/bundle/${bundle.id}`} className="shrink-0" aria-label={bundle.title}>
                  <McpLogo
                    logoUrl={bundle.logoUrl}
                    slug={bundle.slug}
                    name={bundle.title}
                    className="w-5 h-5"
                    fallback={<Layers className="w-5 h-5 text-saffron shrink-0" />}
                  />
                </Link>

                <div className="min-w-0">
                  <Link href={`/cowork/bundle/${bundle.id}`} className="block">
                    <h3 className="font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-saffron transition truncate">
                      {bundle.title}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2 font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF] mt-0.5">
                    <Link href={`/publishers/${publisherDisplay}`} className="hover:text-saffron transition font-medium">
                      @{publisherDisplay}
                    </Link>
                    <span>·</span>
                    <span>{mcpsList.length} MCPs</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveToggle}
                disabled={isSaving}
                className={`p-1.5 rounded-lg transition cursor-pointer shrink-0 ${
                  isSaved ? 'text-saffron' : 'text-[#52504A] dark:text-[#9CA3AF] hover:text-[#111110] dark:hover:text-white'
                }`}
                title={isSaved ? 'Remove from saved' : 'Save bundle'}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link href={`/cowork/bundle/${bundle.id}`} className="block">
              <p
                className={`font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] leading-relaxed ${
                  isTall ? 'line-clamp-4' : 'line-clamp-2 min-h-[34px]'
                }`}
              >
                {bundle.shortDescription || 'Splice Bundle connecting multiple MCP tools into 1 turn.'}
              </p>
            </Link>

            {isTall ? (
              <div className="space-y-1.5 pt-0.5">
                {visibleMcps.map((mcpSlug) => (
                  <Link
                    key={mcpSlug}
                    href={`/cowork/mcp/${mcpSlug}`}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[#D4CFC4] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#141414] hover:border-saffron/50 font-sans text-xs font-medium text-[#111110] dark:text-[#F4F4F5] transition"
                  >
                    {getMcpIcon(mcpSlug, 'w-3.5 h-3.5 shrink-0')}
                    <span className="truncate">{mcpSlug}</span>
                  </Link>
                ))}
                {extraMcps > 0 && (
                  <span className="font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF] px-1">
                    +{extraMcps} more
                  </span>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                {visibleMcps.map((mcpSlug) => (
                  <span
                    key={mcpSlug}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#3F3E39] dark:text-[#D4D4D8]"
                  >
                    {getMcpIcon(mcpSlug, 'w-3.5 h-3.5')}
                    <span>{mcpSlug}</span>
                  </span>
                ))}
                {extraMcps > 0 && (
                  <span className="font-sans text-xs text-[#4A4843] dark:text-[#9CA3AF]">+{extraMcps}</span>
                )}
              </div>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-[#E2DDD2] dark:border-[#222222] flex items-center justify-between gap-2">
            <BinduMorphButton onClick={copyCliCommand}>
              {copiedCli ? 'Copied CLI' : 'Copy CLI'}
            </BinduMorphButton>

            <LotusButton onClick={copyPromptCommand} className="btn-lotus-compact text-xs">
              {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt'}
            </LotusButton>
          </div>
        </>
      )}
    </div>
  );
}
