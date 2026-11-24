'use client';

import React, { useState } from 'react';
import { McpIcon } from '@/components/svg/McpBrandIcons';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';

export interface MandapaPlinthCardProps {
  id?: string;
  title?: string;
  slug?: string;
  savings?: string;
  description?: string;
  cli?: string;
  githubUrl?: string;
  category?: string;
  isCommunity?: boolean;
  isRawMode?: boolean;
  onToggleMode?: (e: React.MouseEvent) => void;
  onInspect?: () => void;
}

export function MandapaPlinthCard({
  title = '1Forge Finance APIs',
  slug = '/1forge-com',
  savings = '29.6% saved',
  description = 'Stock and Forex Data and Realtime Quotes',
  cli = 'npx @postpipe/splice serve 1forge-com',
  githubUrl,
  category,
  isCommunity = false,
  isRawMode = false,
  onToggleMode,
  onInspect,
}: MandapaPlinthCardProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const cleanName = slug.replace(/^[@/]/, '');
  const cliInjectionCmd = `npx @postpipe/splice add ${cleanName}`;
  const aiPromptText = `Add and configure the @postpipe/splice MCP server for "${title}" (${cleanName}).\nServe command: ${cli}\nThis compiles the OpenAPI schema into 3 lean Code Mode tools (search, describe, execute) strictly under 1,500 tokens for autonomous agentic workflows.`;

  const handleCopyCliInjection = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(cliInjectionCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  const handleCopyAiPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(aiPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <article
      onClick={onInspect}
      className="relative flex flex-col justify-between rounded-2xl border cursor-pointer bg-[#FAF9F6] dark:bg-[#0F0F0F] border-[#E5DFD5] dark:border-[#222222] text-[#1A1816] dark:text-[#F4F4F5] p-5 transition-all duration-200 hover:border-black/25 dark:hover:border-white/25 hover:shadow-md select-none"
    >
      <div className="space-y-3.5">
        {/* Header Row: MCP Logo, Title, Slug, Savings Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl p-1.5 border border-[#E5DFD5] dark:border-[#222222] bg-white dark:bg-[#0B0B0B] flex items-center justify-center shrink-0 shadow-xs">
              <McpIcon
                slug={slug}
                title={title}
                githubUrl={githubUrl}
                className="w-5 h-5"
              />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-[#1A1816] dark:text-[#F4F4F5]">
                {title}
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs text-[#71717A]">
                {slug}
              </p>
            </div>
          </div>

          {savings && (
            <span
              className="shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10.5px]"
              style={{
                color: '#EA580C',
                backgroundColor: 'rgba(234, 88, 12, 0.08)',
                borderColor: 'rgba(234, 88, 12, 0.28)',
              }}
            >
              {savings}
            </span>
          )}
        </div>

        {/* Concise Description */}
        <p className="line-clamp-2 text-xs text-[#55524E] dark:text-[#A1A1AA] leading-relaxed min-h-[32px]">
          {description}
        </p>

        {/* Community Mode Switcher (if applicable) */}
        {isCommunity && onToggleMode && (
          <div
            className="flex items-center justify-between border border-[#E5DFD5] dark:border-[#222222] p-1 rounded-lg bg-[#F5F2EB] dark:bg-[#141414]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onToggleMode}
              className={`flex-1 text-[10px] font-mono py-1 px-1.5 rounded-md transition text-center cursor-pointer ${
                !isRawMode
                  ? 'bg-[#EA580C] text-white font-bold shadow-xs'
                  : 'text-[#71717A] hover:text-[#1A1816] dark:hover:text-[#F4F4F5]'
              }`}
            >
              Code Mode (380 tok)
            </button>
            <button
              type="button"
              onClick={onToggleMode}
              className={`flex-1 text-[10px] font-mono py-1 px-1.5 rounded-md transition text-center cursor-pointer ${
                isRawMode
                  ? 'bg-[#E5DFD5] dark:bg-[#222222] text-[#1A1816] dark:text-[#F4F4F5] font-bold shadow-xs'
                  : 'text-[#71717A] hover:text-[#1A1816] dark:hover:text-[#F4F4F5]'
              }`}
            >
              Raw MCP (~16k tok)
            </button>
          </div>
        )}

        {/* Command Display Bar */}
        <div className="flex w-full items-center justify-between border border-[#E5DFD5] dark:border-[#222222] rounded-lg px-3 py-2 text-left font-mono text-[11px] bg-[#F5F2EB] dark:bg-[#141414]">
          <span className="truncate text-[#1A1816] dark:text-[#F4F4F5] select-all">{cli}</span>
        </div>
      </div>

      {/* Action Buttons Row: CLI Injection (Secondary) + Copy Prompt for AI (Primary) */}
      <div
        className="flex items-center justify-between gap-2 pt-3 mt-4 border-t border-[#E5DFD5] dark:border-[#222222]"
        onClick={(e) => e.stopPropagation()}
      >
        <BinduMorphButton onClick={handleCopyCliInjection}>
          {copiedCli ? 'Copied Injection' : 'CLI Injection'}
        </BinduMorphButton>

        <LotusButton onClick={handleCopyAiPrompt} className="btn-lotus-compact text-xs">
          {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt for AI'}
        </LotusButton>
      </div>
    </article>
  );
}

export default MandapaPlinthCard;
