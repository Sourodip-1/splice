import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';
import StoreCatalog from './StoreCatalog';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { JaliLatticeShimmerHero } from '@/components/JaliLatticeShimmerHero';

export default async function StorePage() {
  const [bundles, communityMcps] = await Promise.all([
    listSpliceBundles(),
    listCommunityMcps(),
  ]);

  return (
    <>
      {/* Animated Splash Screen for /store */}
      <SpliceSplashScreen />

      <div className="mx-auto max-w-7xl px-6 py-6 sm:py-8">
        {/* Shimmering Jali Lattice Hero with Top, Left, and Right Theme Blur */}
        <JaliLatticeShimmerHero
          bundlesCount={bundles.length}
          communityCount={communityMcps.length}
        />

        {/* Interactive Catalog */}
        <StoreCatalog bundles={bundles} communityMcps={communityMcps} />
      </div>
    </>
  );
}
