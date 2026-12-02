import Link from 'next/link';
import { MandalaPlusButton } from '@/components/CraftButtons';
import { listSpliceBundles, listCommunityMcps } from '@splice-mcp/store';
import StoreCatalog from './StoreCatalog';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { buildRouteMetadata } from '@/lib/seo';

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
  const [bundles, communityMcps] = await Promise.all([
    listSpliceBundles(),
    listCommunityMcps(),
  ]);

  return (
    <>
      {/* Animated Splash Screen for /store */}
      <SpliceSplashScreen />

      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
        {/* Clean, Minimal Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-6 border-b border-achromatic-border">
          <div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-achromatic-ink tracking-[-0.03em]">
              MCP Store
            </h1>

            <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1.5 max-w-xl leading-relaxed">
              1,400+ pre-compiled and community MCP servers compiled down to sub-1.5k tokens.
            </p>

            <span className="inline-flex items-center mt-2 text-[10px] bg-saffron/10 text-saffron px-2.5 py-0.5 rounded-full font-mono ml-2">
              Free Forever · ₹0
            </span>
          </div>

          {/* Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/cowork"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-achromatic-border text-xs font-mono text-achromatic-ink hover:border-achromatic-ink transition"
            >
              Publisher Marketplace
            </Link>
            <MandalaPlusButton href="/dashboard/mcps/new">
              Submit MCP
            </MandalaPlusButton>
          </div>
        </div>

        {/* Interactive Catalog */}
        <StoreCatalog bundles={bundles} communityMcps={communityMcps} />
      </div>
    </>
  );
}
