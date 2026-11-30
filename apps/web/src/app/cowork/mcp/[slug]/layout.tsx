import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { getMarketplaceMcpByIdOrSlug } from '@splice-mcp/store';
import { buildRouteMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);

  try {
    const mcp = await getMarketplaceMcpByIdOrSlug(decoded);
    if (mcp) {
      const description =
        mcp.shortDescription ||
        mcp.description?.slice(0, 155) ||
        `Install ${mcp.name} MCP server via Splice by Postpipe in under 1,500 tokens for Cursor, Claude Desktop, and Windsurf.`;

      return buildRouteMetadata({
        title: `${mcp.name} MCP Server`,
        description,
        path: `/cowork/mcp/${mcp.slug || decoded}`,
        keywords: [
          mcp.name,
          `${mcp.name} MCP`,
          `${mcp.name} MCP server`,
          mcp.slug,
          mcp.category,
          ...(Array.isArray(mcp.tags) ? mcp.tags : []),
          ...(Array.isArray(mcp.searchKeywords) ? mcp.searchKeywords : []),
        ].filter(Boolean),
      });
    }
  } catch {
    // Graceful fallback when DB is unavailable during static analysis
  }

  return buildRouteMetadata({
    title: `${decoded} MCP Server`,
    description: `Install the ${decoded} Model Context Protocol server via Splice by Postpipe under 1,500 tokens.`,
    path: `/cowork/mcp/${decoded}`,
    keywords: [decoded, `${decoded} MCP`, `${decoded} MCP server`],
  });
}

export default function MarketplaceMcpLayout({ children }: { children: ReactNode }) {
  return children;
}

