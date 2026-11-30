'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { McpIcon } from '@/components/svg/McpBrandIcons';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import type { BentoVariant } from '@/components/bento/DynamicBentoGrid';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

export interface MandapaPlinthCardProps {
  id?: string;
  title?: string;
  slug?: string;
  description?: string;
  cli?: string;
  githubUrl?: string;
  category?: string;
  isCommunity?: boolean;
  isRawMode?: boolean;
  onToggleMode?: (e: React.MouseEvent) => void;
  onInspect?: () => void;
  variant?: BentoVariant;
  colSpan?: number;
  endpointsCount?: number;
  sampleTools?: string[];
}

function cleanDescriptionText(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function MandapaPlinthCard({
  title = '1Forge Finance APIs',
  slug = '/1forge-com',
  description = 'Stock and Forex Data and Realtime Quotes',
  cli = 'npx @splice-mcp/splice add 1forge-com',
  githubUrl,
  category,
  isCommunity = false,
  isRawMode = false,
  onToggleMode,
  onInspect,
  variant = 'compact',
  endpointsCount,
  sampleTools,
}: MandapaPlinthCardProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedBar, setCopiedBar] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const cleanName = slug.replace(/^[@/]/, '');
  const cliInjectionCmd = `npx @splice-mcp/splice add ${cleanName}`;
  const cleanDesc = cleanDescriptionText(description);
  const validTools = (sampleTools || []).map((t) => t.trim()).filter(Boolean);
  const aiPromptText = `Add and configure the @splice-mcp/splice MCP server for "${title}" (${cleanName}).\nServe command: ${cli}\nThis compiles the OpenAPI schema into 3 lean Code Mode tools (search, describe, execute) strictly under 1,500 tokens for autonomous agentic workflows.`;

  const handleCopyCliInjection = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(cliInjectionCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
    dispatchEnvSetupGuide({
      slug: cleanName,
      title,
      cli: cliInjectionCmd,
      requiredEnv: getRequiredEnvVars(cleanName),
    });
  };

  const handleCopyCommandBar = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(cli);
    setCopiedBar(true);
    setTimeout(() => setCopiedBar(false), 1600);
    dispatchEnvSetupGuide({
      slug: cleanName,
      title,
      cli,
      requiredEnv: getRequiredEnvVars(cleanName),
    });
  };

  const handleCopyAiPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(aiPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const isFeatured = variant === 'featured';
  const isWide = variant === 'wide';
  const isTall = variant === 'tall';

  const commandBar = (
    <button
      type="button"
      onClick={handleCopyCommandBar}
      className="group/cmd flex w-full items-center justify-between gap-2 border border-[#D4CFC4] dark:border-[#262626] hover:border-[#EA580C]/60 rounded-lg px-3 py-1.5 text-left font-mono text-[11px] bg-[#F4F1EA] dark:bg-[#141414] transition-colors cursor-pointer"
      title="Click to copy command"
    >
      <span className="truncate text-[#111110] dark:text-[#F4F4F5]">{cli}</span>
      {copiedBar ? (
        <Check className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-[#52504A] dark:text-[#9CA3AF] group-hover/cmd:text-[#111110] dark:group-hover/cmd:text-[#F4F4F5] shrink-0 transition-colors" />
      )}
    </button>
  );

  const communityToggle = isCommunity && onToggleMode && (
    <div
      className="flex items-center justify-between border border-[#D4CFC4] dark:border-[#262626] p-1 rounded-lg bg-[#F4F1EA] dark:bg-[#141414]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onToggleMode}
        className={`flex-1 font-sans text-[11px] font-medium py-1 px-2 rounded-md transition text-center cursor-pointer ${
          !isRawMode
            ? 'bg-white dark:bg-[#1A1A1A] text-[#EA580C] font-semibold shadow-xs'
            : 'text-[#4A4843] dark:text-[#A1A1AA] hover:text-[#111110] dark:hover:text-[#F4F4F5]'
        }`}
      >
        Splice (~380 tok)
      </button>
      <button
        type="button"
        onClick={onToggleMode}
        className={`flex-1 font-sans text-[11px] font-medium py-1 px-2 rounded-md transition text-center cursor-pointer ${
          isRawMode
            ? 'bg-[#E5DFD5] dark:bg-[#222222] text-[#111110] dark:text-[#F4F4F5] font-semibold shadow-xs'
            : 'text-[#4A4843] dark:text-[#A1A1AA] hover:text-[#111110] dark:hover:text-[#F4F4F5]'
        }`}
      >
        Raw MCP
      </button>
    </div>
  );

  const actionRow = (
    <div
      className="flex items-center justify-between gap-2 pt-3 mt-3 border-t border-[#E2DDD2] dark:border-[#222222]"
      onClick={(e) => e.stopPropagation()}
    >
      <BinduMorphButton onClick={handleCopyCliInjection}>
        {copiedCli ? 'Copied CLI' : 'CLI Injection'}
      </BinduMorphButton>

      <LotusButton onClick={handleCopyAiPrompt} className="btn-lotus-compact text-xs">
        {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt'}
      </LotusButton>
    </div>
  );

  return (
    <article
      onClick={onInspect}
      className={`group relative h-full flex flex-col justify-between rounded-2xl border cursor-pointer bg-white dark:bg-[#0F0F0F] text-[#111110] dark:text-[#F4F4F5] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md select-none overflow-hidden ${
        isFeatured
          ? 'p-5 border-[#C9C2B5] dark:border-[#2B2B2B] hover:border-[#EA580C]/60 shadow-xs'
          : 'p-4 sm:p-5 border-[#D4CFC4] dark:border-[#242424] hover:border-[#111110]/40 dark:hover:border-white/30 shadow-2xs'
      }`}
    >
      {isFeatured ? (
        /* 4-col (2/3 width) Side-by-Side Hero Bento Card — compact height, ample room */
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 h-full">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl p-1.5 border border-[#D4CFC4] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#141414] flex items-center justify-center shrink-0">
                <McpIcon slug={slug} title={title} githubUrl={githubUrl} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-[#EA580C] transition-colors">
                    {title}
                  </h3>
                  {category && (
                    <span className="hidden sm:inline font-sans text-xs font-medium text-[#4A4843] dark:text-[#9CA3AF] shrink-0">
                      · {category}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate font-mono text-xs text-[#4A4843] dark:text-[#9CA3AF]">
                  {slug}
                  {typeof endpointsCount === 'number' && endpointsCount > 0 && (
                    <span className="ml-2 font-sans text-[11px] font-medium text-[#52504A] dark:text-[#9CA3AF]">
                      · {endpointsCount} endpoints
                    </span>
                  )}
                </p>
              </div>
            </div>

            <p className="line-clamp-2 font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] leading-relaxed">
              {cleanDesc}
            </p>
          </div>

          <div
            className="flex flex-col justify-center gap-2.5 md:w-[270px] shrink-0 md:border-l md:border-[#E2DDD2] dark:md:border-[#222222] md:pl-5"
            onClick={(e) => e.stopPropagation()}
          >
            {communityToggle}
            {commandBar}
            <div className="flex items-center justify-between gap-2">
              <BinduMorphButton onClick={handleCopyCliInjection}>
                {copiedCli ? 'Copied CLI' : 'CLI Injection'}
              </BinduMorphButton>
              <LotusButton onClick={handleCopyAiPrompt} className="btn-lotus-compact text-xs">
                {copiedPrompt ? 'Copied' : 'Copy Prompt'}
              </LotusButton>
            </div>
          </div>
        </div>
      ) : isWide ? (
        /* 3-col (1/2 width) Full-Width Top + Toolbar Bottom — prevents cramped narrow title truncation */
        <div className="flex flex-col justify-between h-full gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl p-1.5 border border-[#D4CFC4] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#141414] flex items-center justify-center shrink-0">
                  <McpIcon slug={slug} title={title} githubUrl={githubUrl} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-[#EA580C] transition-colors">
                    {title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-xs text-[#4A4843] dark:text-[#9CA3AF]">
                    {slug}
                    {category && (
                      <span className="ml-2 font-sans text-xs font-medium text-[#52504A] dark:text-[#9CA3AF]">
                        · {category}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {typeof endpointsCount === 'number' && endpointsCount > 0 && (
                <span className="shrink-0 rounded-md border border-[#D4CFC4] dark:border-[#2A2A2A] bg-[#F4F1EA] dark:bg-[#161616] px-2 py-0.5 font-sans font-medium text-[11px] text-[#3F3E39] dark:text-[#D4D4D8] tabular-nums">
                  {endpointsCount} ops
                </span>
              )}
            </div>

            <p className="line-clamp-2 font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] leading-relaxed">
              {cleanDesc}
            </p>
            {communityToggle}
          </div>

          <div
            className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-2.5 border-t border-[#E2DDD2] dark:border-[#222222]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 min-w-0">{commandBar}</div>
            <div className="flex items-center gap-2 shrink-0">
              <BinduMorphButton onClick={handleCopyCliInjection}>
                {copiedCli ? 'Copied' : 'CLI'}
              </BinduMorphButton>
              <LotusButton onClick={handleCopyAiPrompt} className="btn-lotus-compact text-xs">
                {copiedPrompt ? 'Copied' : 'Prompt'}
              </LotusButton>
            </div>
          </div>
        </div>
      ) : (
        /* Tall (2x2) & Compact (2x1) Vertical Bento Card */
        <>
          <div className={isTall ? 'space-y-3.5' : 'space-y-2.5'}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl p-1.5 border border-[#D4CFC4] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#141414] flex items-center justify-center shrink-0">
                  <McpIcon
                    slug={slug}
                    title={title}
                    githubUrl={githubUrl}
                    className="w-5 h-5"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-sans text-sm font-semibold text-[#111110] dark:text-[#F4F4F5] group-hover:text-[#EA580C] transition-colors">
                    {title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-xs text-[#4A4843] dark:text-[#9CA3AF]">
                    {slug}
                  </p>
                </div>
              </div>

              {typeof endpointsCount === 'number' && endpointsCount > 0 && (
                <span className="shrink-0 rounded-md border border-[#D4CFC4] dark:border-[#2A2A2A] bg-[#F4F1EA] dark:bg-[#161616] px-2 py-0.5 font-sans font-medium text-[11px] text-[#3F3E39] dark:text-[#D4D4D8] tabular-nums">
                  {endpointsCount} ops
                </span>
              )}
            </div>

            <p
              className={`font-sans text-xs text-[#3F3E39] dark:text-[#B4B4BC] leading-relaxed ${
                isTall ? 'line-clamp-5' : 'line-clamp-2 min-h-[34px]'
              }`}
            >
              {cleanDesc}
            </p>

            {isTall && validTools.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {validTools.slice(0, 3).map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded-md border border-[#D4CFC4] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#141414] font-mono text-[10.5px] text-[#3F3E39] dark:text-[#D4D4D8] truncate max-w-[165px]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}

            {isTall && category && (
              <div className="font-sans text-xs font-medium text-[#4A4843] dark:text-[#9CA3AF]">
                {category}
              </div>
            )}

            {communityToggle}
          </div>

          <div className="pt-3">
            {commandBar}
            {actionRow}
          </div>
        </>
      )}
    </article>
  );
}

export default MandapaPlinthCard;
