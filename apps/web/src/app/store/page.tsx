import Link from 'next/link';
import { MandalaPlusButton } from '@/components/CraftButtons';
import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';
import StoreCatalog from './StoreCatalog';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';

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
          </div>

          {/* Action */}
          <div className="flex items-center shrink-0">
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
