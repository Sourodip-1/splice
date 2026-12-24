'use client';

import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { SpliceRegistryCard } from '@/components/ui/splice-registry-card';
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
  featured?: boolean;
  forceCompact?: boolean;
  onCliInjection?: () => void;
  onCopySuccess?: (label: string) => void;
}

export function MarketplaceMcpCard({
  mcp,
  isSavedInitial = false,
  onToggleSave,
  variant = 'compact',
  featured = false,
  forceCompact = false,
  onCliInjection,
  onCopySuccess,
}: MarketplaceMcpCardProps) {
  const { isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isSaving, setIsSaving] = useState(false);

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
  const rawTools: any[] = Array.isArray(manifest.tools)
    ? manifest.tools
    : Array.isArray(manifest.capabilities?.tools)
      ? manifest.capabilities.tools
      : [];
  const toolCount = rawTools.length;
  const toolPreviewNames: string[] = rawTools
    .slice(0, 5)
    .map((t: any) => String(t?.name || t || '').trim())
    .filter(Boolean);

  const stageTools =
    toolPreviewNames.length === 0
      ? ['search()', 'describe()', 'execute()']
      : toolCount > toolPreviewNames.length
        ? [
            ...toolPreviewNames,
            `+${(toolCount - toolPreviewNames.length).toLocaleString()} more tools`,
          ]
        : toolPreviewNames;

  const cliCmd = `npx @splice-mcp/splice add ${mcp.slug}`;
  const isFeatured = Boolean(featured || variant === 'featured') && !forceCompact;
  const cleanDesc = cleanDescriptionText(
    mcp.shortDescription || mcp.description || 'Model Context Protocol server for AI coding environments.'
  );

  return (
    <SpliceRegistryCard
      title={mcp.name}
      slug={mcp.slug}
      subtitle={`@${publisherDisplay}`}
      stageHeaderLeft={isFeatured ? mcp.category || 'Developer Tools' : `/${mcp.slug}`}
      metricLabel={`${toolCount} tool${toolCount === 1 ? '' : 's'}`}
      stageFooterRight={mcp.version ? `v${mcp.version} · MCP Server` : 'MCP Server'}
      description={cleanDesc}
      icon={
        <McpLogo
          logoUrl={mcp.logoUrl}
          slug={mcp.slug}
          name={mcp.name}
          className="h-5 w-5"
          iconClassName="h-5 w-5"
        />
      }
      sampleItems={stageTools}
      cliCommand={cliCmd}
      displayCommand={isFeatured ? cliCmd : `splice add ${mcp.slug}`}
      promptText={`Add and configure the @splice-mcp/splice MCP server for "${mcp.name}" (${mcp.slug}).\nInstall command: ${cliCmd}`}
      href={`/cowork/mcp/${mcp.slug}`}
      featured={isFeatured}
      forceCompact={forceCompact}
      onCliInjection={onCliInjection}
      onCopyCli={() => {
        onCopySuccess?.(`CLI command (${mcp.slug})`);
        dispatchEnvSetupGuide({
          slug: mcp.slug,
          title: mcp.name,
          cli: cliCmd,
          requiredEnv: getRequiredEnvVars(
            mcp.slug,
            (mcp.manifest as any)?.auth?.requiredEnv || (mcp.manifest as any)?.requiredEnv
          ),
        });
      }}
      onCopyPrompt={() => onCopySuccess?.(`${mcp.name} prompt`)}
      headerAction={
        <button
          type="button"
          onClick={handleSaveToggle}
          disabled={isSaving}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer ${
            isSaved
              ? 'text-achromatic-ink'
              : 'text-achromatic-muted hover:bg-achromatic-elevated hover:text-achromatic-ink'
          }`}
          title={isSaved ? 'Remove from saved' : 'Save to library'}
          aria-label={isSaved ? 'Remove from saved' : 'Save to library'}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      }
    />
  );
}
