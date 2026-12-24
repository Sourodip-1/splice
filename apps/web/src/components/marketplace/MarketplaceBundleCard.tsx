'use client';

import React, { useState } from 'react';
import { Bookmark, Layers } from 'lucide-react';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { SpliceRegistryCard } from '@/components/ui/splice-registry-card';
import { useAuth } from '@/context/AuthContext';
import type { DbMarketplaceBundle } from '@splice-mcp/store';
import type { BentoVariant } from '@/components/bento/DynamicBentoGrid';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';

interface MarketplaceBundleCardProps {
  bundle: DbMarketplaceBundle;
  isSavedInitial?: boolean;
  onToggleSave?: (id: string, saved: boolean) => void;
  variant?: BentoVariant;
  featured?: boolean;
  forceCompact?: boolean;
  onCliInjection?: () => void;
  onCopySuccess?: (label: string) => void;
}

export function MarketplaceBundleCard({
  bundle,
  isSavedInitial = false,
  onToggleSave,
  variant = 'compact',
  featured = false,
  forceCompact = false,
  onCliInjection,
  onCopySuccess,
}: MarketplaceBundleCardProps) {
  const { isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isSaving, setIsSaving] = useState(false);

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

  const bundleSlug = bundle.slug || bundle.id;
  const cliCmd = `npx @splice-mcp/splice run ${bundleSlug}`;
  const mcpsList = Array.isArray(bundle.mcps) ? bundle.mcps : [];
  const resolvedEnv = getRequiredEnvVars(
    bundleSlug,
    Array.isArray(bundle.requiredEnv) ? bundle.requiredEnv : undefined,
    mcpsList
  );
  const publisherDisplay = bundle.publisherUsername || bundle.publisherName || 'splice';
  const isFeatured = Boolean(featured || variant === 'featured') && !forceCompact;

  const promptText = `Add and configure the @splice-mcp/splice CoWork bundle "${bundle.title}" (${bundleSlug}).\nRun command: ${cliCmd}\nIncluded MCPs: ${mcpsList.join(', ')}.`;

  const stageMcps =
    mcpsList.length === 0
      ? ['search()', 'describe()', 'execute()']
      : mcpsList.length <= 6
        ? mcpsList
        : [...mcpsList.slice(0, 5), `+${mcpsList.length - 5} more MCPs`];

  return (
    <SpliceRegistryCard
      title={bundle.title}
      slug={bundleSlug}
      subtitle={`@${publisherDisplay}`}
      stageHeaderLeft={isFeatured ? bundle.category || 'CoWork Bundle' : `/${bundleSlug}`}
      metricLabel={`${mcpsList.length} MCP${mcpsList.length === 1 ? '' : 's'}`}
      stageFooterRight="CoWork Bundle · Multi-Tool"
      description={
        bundle.shortDescription ||
        bundle.description ||
        'CoWork bundle connecting multiple MCP tools in a single server.'
      }
      icon={
        <McpLogo
          logoUrl={bundle.logoUrl}
          slug={bundle.slug}
          name={bundle.title}
          className="h-5 w-5"
          fallback={<Layers className="h-5 w-5 text-achromatic-ink" />}
        />
      }
      sampleItems={stageMcps}
      cliCommand={cliCmd}
      displayCommand={isFeatured ? cliCmd : `splice run ${bundleSlug}`}
      promptText={promptText}
      href={`/cowork/bundle/${bundle.id}`}
      featured={isFeatured}
      forceCompact={forceCompact}
      onCliInjection={onCliInjection}
      onCopyCli={() => {
        onCopySuccess?.(`CLI command (${bundleSlug})`);
        dispatchEnvSetupGuide({
          slug: bundleSlug,
          title: bundle.title,
          cli: cliCmd,
          requiredEnv: resolvedEnv,
        });
      }}
      onCopyPrompt={() => onCopySuccess?.(`${bundle.title} prompt`)}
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
          title={isSaved ? 'Remove from saved' : 'Save bundle'}
          aria-label={isSaved ? 'Remove from saved' : 'Save bundle'}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      }
    />
  );
}
