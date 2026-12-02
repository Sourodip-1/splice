'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import { useAuth } from '@/context/AuthContext';
import type { DbMarketplaceMcp } from '@splice-mcp/store';
import type { BentoVariant } from '@/components/bento/DynamicBentoGrid';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

function cleanDescriptionText(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

interface MarketplaceMcpCardProps {
  mcp: DbMarketplaceMcp;
  isSavedInitial?: boolean;
  onToggleSave?: (id: string, saved: boolean) => void;
  variant?: BentoVariant;
}

export function MarketplaceMcpCard({
  mcp,
  isSavedInitial = false,
  onToggleSave,
  variant = 'compact',
}: MarketplaceMcpCardProps) {
  const { isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleSaveToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      window.location.href = `/login?redirect=/cowork/mcp/${mcp.slug}`;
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
        body: JSON.stringify({ itemType: 'mcp', itemId: mcp.id }),
      });
      if (res.ok) {
        const data = await res.json();
        setIsSaved(data.saved);
        onToggleSave?.(mcp.id, data.saved);
      } else {
        setIsSaved(!nextSaved);
      }
    } catch {
      setIsSaved(!nextSaved);
    } finally {
      setIsSaving(false);
    }
  };

  const publisherDisplay = mcp.publisherUsername || mcp.publisherName || 'splice';
  const manifest = mcp.manifest || {};
  const toolCount = Array.isArray(manifest.tools)
    ? manifest.tools.length
    : Array.isArray(manifest.capabilities?.tools)
      ? manifest.capabilities.tools.length
      : 0;

  const handleCopyCli = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cli = `npx @splice-mcp/splice add ${mcp.slug}`;
    navigator.clipboard.writeText(cli);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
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

  const handleCopyPrompt = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const promptText = `Add and configure the @splice-mcp/splice MCP server for "${mcp.name}" (${mcp.slug}).\nInstall command: npx @splice-mcp/splice add ${mcp.slug}`;
    navigator.clipboard.writeText(promptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const isFeatured = variant === 'featured';
  const isWide = variant === 'wide';
  const isTall = variant === 'tall';
  const rawTools: any[] = Array.isArray(mcp.manifest?.tools)
    ? mcp.manifest.tools
    : Array.isArray(mcp.manifest?.capabilities?.tools)
      ? mcp.manifest.capabilities.tools
      : [];
  const toolPreviewNames: string[] = rawTools
    .slice(0, isTall ? 4 : isFeatured ? 3 : 0)
    .map((t: any) => String(t?.name || t || '').trim())
    .filter(Boolean);
  const cleanDesc = cleanDescriptionText(
    mcp.shortDescription || mcp.description || 'Model Context Protocol server for AI coding environments.'
  );

  return (
    <div className="group relative h-full flex flex-col justify-between p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface hover:border-saffron/40 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-2xs hover:shadow-md">
      {/* Top row: Icon, Name, Publisher, Save button */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href={`/cowork/mcp/${mcp.slug}`}
              className="w-9 h-9 rounded-xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0 p-1.5 group-hover:border-saffron/40 transition"
              aria-label={mcp.name}
            >
              <McpLogo
                logoUrl={mcp.logoUrl}
                slug={mcp.slug}
                name={mcp.name}
                className="w-5 h-5"
                iconClassName="w-5 h-5"
              />
            </Link>

            <div className="min-w-0">
              <Link href={`/cowork/mcp/${mcp.slug}`} className="block">
                <h3 className="font-sans text-sm font-semibold text-achromatic-ink group-hover:text-saffron transition truncate">
                  {mcp.name}
                </h3>
              </Link>

              <Link
                href={`/publishers/${publisherDisplay}`}
                className="text-xs font-mono text-achromatic-muted hover:text-saffron transition inline-block mt-0.5"
              >
                @{publisherDisplay}
              </Link>
            </div>
          </div>

          {/* Save Button */}
          <button
            type="button"
            onClick={handleSaveToggle}
            disabled={isSaving}
            className={`p-1.5 rounded-lg transition cursor-pointer shrink-0 ${
              isSaved
                ? 'text-saffron'
                : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save to library'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Short Description */}
        <Link href={`/cowork/mcp/${mcp.slug}`} className="block">
          <p
            className={`font-sans text-xs text-achromatic-muted leading-relaxed min-h-[36px] ${
              isTall ? 'line-clamp-5' : isFeatured || isWide ? 'line-clamp-3' : 'line-clamp-2'
            }`}
          >
            {cleanDesc}
          </p>
        </Link>

        {/* Tool previews on tall / featured cards */}
        {toolPreviewNames.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {toolPreviewNames.map((tName) => (
              <span
                key={tName}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-muted truncate max-w-[140px]"
              >
                {tName}
              </span>
            ))}
          </div>
        )}

        {/* Category + tool count */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-muted">
            {mcp.category || 'Developer Tools'}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-muted">
            {toolCount} tool{toolCount === 1 ? '' : 's'}
          </span>
          {mcp.version && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-muted">
              v{mcp.version}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Footer: Copy CLI (Left) + Copy Prompt (Right) */}
      <div className="pt-4 mt-5 border-t border-achromatic-border flex items-center justify-between gap-2">
        <BinduMorphButton onClick={handleCopyCli}>
          {copiedCli ? 'Copied CLI' : 'Copy CLI'}
        </BinduMorphButton>

        <LotusButton onClick={handleCopyPrompt} className="btn-lotus-compact text-xs">
          {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt'}
        </LotusButton>
      </div>
    </div>
  );
}
