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
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
              MCP Store &amp; Registry
            </h1>

            <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-xl leading-relaxed">
              1,028+ pre-compiled and community MCP servers compiled down to sub-1.5k tokens.
            </p>
          </div>

          {/* Minimal Live Counters */}
          <div className="flex items-center gap-3 font-mono text-xs text-achromatic-muted shrink-0">
            <span>
              Thin: <strong className="text-achromatic-ink font-semibold">{bundles.length}</strong>
            </span>
            <span className="text-[#E5DFD5] dark:text-[#262626]">/</span>
            <span>
              Community: <strong className="text-achromatic-ink font-semibold">{communityMcps.length}</strong>
            </span>
          </div>
        </div>

        {/* Interactive Catalog */}
        <StoreCatalog bundles={bundles} communityMcps={communityMcps} />
      </div>
    </>
  );
}
