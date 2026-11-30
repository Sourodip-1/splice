import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { getMarketplaceBundleByIdOrSlug } from '@splice-mcp/store';
import { buildRouteMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const decoded = decodeURIComponent(id);

  try {
    const bundle = await getMarketplaceBundleByIdOrSlug(decoded);
    if (bundle) {
      const mcps = Array.isArray(bundle.mcps) ? bundle.mcps : [];
      const description =
        bundle.shortDescription ||
        bundle.description?.slice(0, 155) ||
        `Run the ${bundle.title} CoWork MCP bundle combining ${mcps.join(', ') || 'multiple tools'} in a single sub-1,500 token server.`;

      return buildRouteMetadata({
        title: `${bundle.title} — CoWork MCP Bundle`,
        description,
        path: `/cowork/bundle/${bundle.id}`,
        keywords: [
          bundle.title,
          `${bundle.title} MCP bundle`,
          bundle.slug,
          bundle.category,
          ...mcps.map((m) => `${m} MCP`),
          ...(Array.isArray(bundle.tags) ? bundle.tags : []),
          ...(Array.isArray(bundle.searchKeywords) ? bundle.searchKeywords : []),
        ].filter(Boolean),
      });
    }
  } catch {
    // Graceful fallback
  }

  return buildRouteMetadata({
    title: `${decoded} — CoWork MCP Bundle`,
    description: `Install CoWork multi-MCP bundle ${decoded} via Splice by Postpipe.`,
    path: `/cowork/bundle/${decoded}`,
    keywords: [decoded, 'CoWork MCP bundle'],
  });
}

export default function MarketplaceBundleLayout({ children }: { children: ReactNode }) {
  return children;
}

