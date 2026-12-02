import { NextResponse } from 'next/server';
import {
  listSpliceBundles,
  listCommunityMcps,
  listMarketplaceMcps,
} from '@splice-mcp/store';

export async function GET() {
  try {
    const [bundles, community, marketplaceMcps] = await Promise.all([
      listSpliceBundles(),
      listCommunityMcps(),
      listMarketplaceMcps({ isPublicOnly: true, limit: 500 }),
    ]);

    const itemMap = new Map<string, {
      slug: string;
      title: string;
      type: 'splice' | 'community' | 'marketplace';
      tokens: number;
      description: string;
      toolCount: number;
    }>();

    // 1. Published marketplace MCPs (real user submissions) come first
    for (const m of marketplaceMcps) {
      const slug = m.slug.toLowerCase().replace(/^[@/]/, '');
      const manifest = m.manifest || {};
      const toolCount = Array.isArray(manifest.tools)
        ? manifest.tools.length
        : Array.isArray(manifest.capabilities?.tools)
          ? manifest.capabilities.tools.length
          : 0;
      itemMap.set(slug, {
        slug,
        title: m.name,
        type: 'marketplace',
        tokens: 380,
        description: m.shortDescription || m.description || 'Published MCP server',
        toolCount,
      });
    }

    // 2. Add Thin Splices (pre-compiled bundles) when not already present
    for (const b of bundles) {
      const slug = b.name.toLowerCase().replace(/^[@/]/, '');
      if (!itemMap.has(slug)) {
        itemMap.set(slug, {
          slug,
          title: b.title,
          type: 'splice',
          tokens: b.metrics?.spliceMcpTokens || 380,
          description: b.description || `Splice Code Mode for ${b.title}`,
          toolCount: b.endpoints?.length || b.metrics?.endpointCount || 0,
        });
      }
    }

    // 3. Add Community MCPs only if not already present
    for (const c of community) {
      const slug = c.slug.toLowerCase().replace(/^[@/]/, '');
      if (!itemMap.has(slug)) {
        itemMap.set(slug, {
          slug,
          title: c.title,
          type: 'community',
          tokens: 380,
          description: c.description || 'Community MCP Server',
          toolCount: 0,
        });
      }
    }

    const items = Array.from(itemMap.values());
    return NextResponse.json({ items, total: items.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
