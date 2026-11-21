import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';
import { Layers } from 'lucide-react';
import StoreCatalog from './StoreCatalog';

export default async function StorePage() {
  const [bundles, communityMcps] = await Promise.all([
    listSpliceBundles(),
    listCommunityMcps(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
            <Layers className="h-4 w-4" />
            <span>Unified MCP Registry & Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white mt-1">MCP Store & Registry</h1>
          <p className="text-sm text-slate-400 mt-1">
            Browse {bundles.length + communityMcps.length}+ Model Context Protocol servers — featuring ultra-thin 380-token Splice Code Mode engines alongside the open community ecosystem.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-300 font-mono">
            <span>⚡ Thin Splices:</span> <strong className="text-indigo-400">{bundles.length}</strong>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-300 font-mono">
            <span>🌐 Community:</span> <strong className="text-emerald-400">{communityMcps.length}</strong>
          </div>
        </div>
      </div>

      {/* Interactive Catalog */}
      <StoreCatalog bundles={bundles} communityMcps={communityMcps} />
    </div>
  );
}

