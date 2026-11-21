import { listSpliceBundles } from '@postpipe/splice-store';
import { Layers } from 'lucide-react';
import StoreCatalog from './StoreCatalog';

export default async function StorePage() {
  const bundles = await listSpliceBundles();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
            <Layers className="h-4 w-4" />
            <span>Public Registry</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white mt-1">Thin MCP Store</h1>
          <p className="text-sm text-slate-400 mt-1">
            Pre-compiled, token-optimized Code Mode MCP servers guaranteed under 1,500 tokens.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-300 font-mono">
          <span>Seeded in Neon DB:</span> <strong className="text-indigo-400">{bundles.length} APIs</strong>
        </div>
      </div>

      {/* Interactive Catalog */}
      <StoreCatalog bundles={bundles} />
    </div>
  );
}

