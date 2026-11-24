import { NextResponse } from 'next/server';
import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';

export async function GET() {
  try {
    const [bundles, community] = await Promise.all([
      listSpliceBundles(),
      listCommunityMcps(),
    ]);

    const itemMap = new Map<string, {
      slug: string;
      title: string;
      type: 'splice' | 'community';
      tokens: number;
      description: string;
    }>();

    // 1. Add Thin Splices first (high-priority pre-compiled bundles)
    for (const b of bundles) {
      const slug = b.name.toLowerCase().replace(/^[@/]/, '');
      itemMap.set(slug, {
        slug,
        title: b.title,
        type: 'splice',
        tokens: b.metrics?.spliceMcpTokens || 380,
        description: b.description || `Splice Code Mode for ${b.title}`,
      });
    }

    // 2. Add Community MCPs only if not already present
    for (const c of community) {
      const slug = c.slug.toLowerCase().replace(/^[@/]/, '');
      if (!itemMap.has(slug)) {
        itemMap.set(slug, {
          slug,
          title: c.title,
          type: 'community',
          tokens: 380,
          description: c.description || 'Community MCP Server',
        });
      }
    }

    const items = Array.from(itemMap.values());
    return NextResponse.json({ items });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
