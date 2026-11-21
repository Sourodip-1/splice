import Link from 'next/link';
import { listSpliceBundles } from '@postpipe/splice-store';
import { Layers, ArrowRight, Check, Copy, Zap, Search, ShieldCheck } from 'lucide-react';

const LOGO_MAP: Record<string, string> = {
  stripe: '💳',
  github: '🐙',
  slack: '💬',
  resend: '📧',
  httpbin: '⚡',
};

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
          <span>Total Seeded:</span> <strong className="text-indigo-400">{bundles.length} APIs</strong>
        </div>
      </div>

      {/* Grid of Splices */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bundles.map((bundle) => {
          const logo = LOGO_MAP[bundle.name] || '📦';
          return (
            <div
              key={bundle.name}
              className="glow-card rounded-2xl p-6 flex flex-col justify-between transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">{logo}</span>
                    <div>
                      <h2 className="font-bold text-white text-lg">{bundle.title}</h2>
                      <span className="text-xs text-slate-400 font-mono">/{bundle.name}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {bundle.metrics.reductionPercent}%
                  </span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {bundle.description}
                </p>

                {/* Metrics Badges */}
                <div className="mt-5 grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
                  <div>
                    <span className="text-slate-500 text-[11px] block">Endpoints</span>
                    <strong className="text-white font-mono">{bundle.endpoints.length}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[11px] block">Schema Cost</span>
                    <strong className="text-emerald-400 font-mono">{bundle.metrics.spliceMcpTokens} tokens</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="text-[11px] text-slate-400 font-mono">
                  Saved: <strong className="text-indigo-400 font-semibold">{bundle.metrics.savedTokens.toLocaleString()}</strong> tokens
                </div>
                <Link
                  href={`/playground?splice=${bundle.name}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
                >
                  <span>Test in Sandbox</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

