import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';
import StoreCatalog from './StoreCatalog';
import { RangoliStars } from '@/components/svg/IndianIcons';
import { JaliMark } from '@/components/svg/JaliLogo';
import { JaliDivider } from '@/components/svg/JaliDivider';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { Zap, Globe } from 'lucide-react';

export default async function StorePage() {
  const [bundles, communityMcps] = await Promise.all([
    listSpliceBundles(),
    listCommunityMcps(),
  ]);

  return (
    <>
      {/* Animated Splash Screen for /store */}
      <SpliceSplashScreen />

      <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-8 border-b border-achromatic-border">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <RangoliStars className="h-3 text-saffron" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-saffron font-bold">
              Autonomous MCP Registry & Engine
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
            MCP Store & Registry
          </h1>

          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-2xl leading-relaxed">
            Browse <strong className="text-achromatic-ink font-mono">{bundles.length + communityMcps.length}+</strong> Model Context Protocol servers. Every server is compiled into or wrapped by Splice’s 3-tool Code Mode runtime, keeping context window consumption strictly under 1,500 tokens.
          </p>
        </div>

        {/* Live Counters */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="border border-achromatic-border bg-achromatic-surface px-3 py-1.5 font-mono text-xs text-achromatic-ink flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-saffron" />
            <span className="text-achromatic-muted">Thin Splices:</span>
            <strong className="text-saffron font-bold">{bundles.length}</strong>
          </div>
          <div className="border border-achromatic-border bg-achromatic-surface px-3 py-1.5 font-mono text-xs text-achromatic-ink flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-emerald-500" />
            <span className="text-achromatic-muted">Community:</span>
            <strong className="text-emerald-500 font-bold">{communityMcps.length}</strong>
          </div>
        </div>
      </div>

      {/* Interactive Catalog with Drawer & Code Mode toggle */}
      <StoreCatalog bundles={bundles} communityMcps={communityMcps} />

      {/* Jali Divider */}
      <JaliDivider className="mt-20" />
    </div>
    </>
  );
}
