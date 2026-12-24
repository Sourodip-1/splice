import Link from 'next/link';
import {
  listSpliceBundles,
  listCommunityMcps,
  listMarketplaceMcps,
} from '@splice-mcp/store';
import StoreCatalog from './StoreCatalog';
import { buildRouteMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildRouteMetadata({
  title: 'MCP Store — 1,600+ Model Context Protocol Servers',
  description:
    'Browse Splice MCP Store & MCP Market by Postpipe: 1,600+ pre-compiled and community Model Context Protocol servers compressed to sub-1,500 tokens for Cursor, Claude Desktop, Windsurf, and Antigravity.',
  path: '/store',
  keywords: [
    'MCP Store',
    'MCPstore',
    'MCP Market',
    'MCPmarket',
    'browse MCP servers',
    'install MCP servers',
    'OpenAPI MCP catalog',
    'community MCP directory',
  ],
});

export default async function StorePage() {
  const [bundles, communityMcps, marketplaceMcps] = await Promise.all([
    listSpliceBundles(),
    listCommunityMcps(),
    listMarketplaceMcps({ isPublicOnly: true, limit: 200 }),
  ]);

  const marketplaceSlugs = new Set(
    marketplaceMcps.map((m) => m.slug.toLowerCase().replace(/^[@/]/, ''))
  );
  const uniqueCommunityCount = communityMcps.filter(
    (c) => !marketplaceSlugs.has(c.slug.toLowerCase().replace(/^[@/]/, ''))
  ).length;
  const totalCount = bundles.length + marketplaceMcps.length + uniqueCommunityCount;

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
        {/* Minimal Vercel Geist Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-achromatic-border">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-achromatic-ink">
                MCP Store
              </h1>
              <span className="rounded-md border border-achromatic-border bg-achromatic-surface px-2 py-0.5 font-mono text-[11px] tabular-nums text-achromatic-muted">
                {totalCount.toLocaleString()} servers
              </span>
            </div>

            <p className="mt-1.5 max-w-xl text-sm text-achromatic-muted leading-relaxed">
              Pre-compiled and community MCP servers compressed to sub-1.5k tokens.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/cowork"
              className="inline-flex h-8 items-center justify-center rounded-md border border-achromatic-border bg-achromatic-surface px-3 text-xs font-medium text-achromatic-ink transition-colors hover:bg-achromatic-elevated"
            >
              CoWork
            </Link>
            <Link
              href="/dashboard/mcps/new"
              className="inline-flex h-8 items-center justify-center rounded-md bg-achromatic-ink px-3.5 text-xs font-medium text-achromatic-bg transition-opacity hover:opacity-90"
            >
              Submit MCP
            </Link>
          </div>
        </header>

        {/* Interactive Catalog */}
        <StoreCatalog
          bundles={bundles}
          communityMcps={communityMcps}
          marketplaceMcps={marketplaceMcps}
        />
      </div>
    </div>
  );
}
