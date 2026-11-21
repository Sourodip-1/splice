import Link from 'next/link';
import { ArrowRight, Terminal, Zap, Shield, Sparkles, Layers, Cpu, Code2, CheckCircle2 } from 'lucide-react';
import TokenCalculator from '@/components/TokenCalculator';

const FEATURED_SPLICES = [
  { name: 'stripe', title: 'Stripe Payments', endpoints: 612, reduction: '99.9%', logo: '💳', category: 'Billing' },
  { name: 'github', title: 'GitHub v3 REST', endpoints: 845, reduction: '99.9%', logo: '🐙', category: 'DevOps' },
  { name: 'slack', title: 'Slack Web API', endpoints: 174, reduction: '99.6%', logo: '💬', category: 'Communication' },
  { name: 'httpbin', title: 'HTTPBin Sandbox', endpoints: 73, reduction: '97.9%', logo: '⚡', category: 'Utilities' },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-indigo-600/15 via-violet-600/5 to-transparent blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-400 mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Postpipe Splice — Ultra-Lean Model Context Protocol</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
          The Registry & Engine for{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
            Thin MCPs
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
          Stop dumping 50,000 tokens of JSON schemas into your model. Splice compiles your entire API into a{' '}
          <strong className="text-white font-medium">3-tool Code Mode server</strong> consuming{' '}
          <span className="text-emerald-400 font-semibold font-mono">under 380 tokens</span>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/store"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            <span>Browse Public Store</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#calculator"
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            <span>Test Token Diet</span>
          </a>
          <Link
            href="/playground"
            className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-6 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-950/40"
          >
            <Terminal className="h-4 w-4" />
            <span>Agent Playground</span>
          </Link>
        </div>

        {/* CLI Command Pill */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-300">
          <span className="text-slate-500">$</span>
          <span>npx @postpipe/splice serve ./openapi.json</span>
          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-medium text-indigo-400">
            Local Air-Gapped
          </span>
        </div>
      </section>

      {/* Token Calculator Section */}
      <section id="calculator" className="relative mx-auto max-w-5xl px-6 py-12">
        <TokenCalculator />
      </section>

      {/* Featured Splices */}
      <section className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Popular Pre-Compiled Splices</h2>
            <p className="text-sm text-slate-400 mt-1">Ready to plug into Cursor or Claude Desktop in one click</p>
          </div>
          <Link href="/store" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_SPLICES.map((s) => (
            <div key={s.name} className="glow-card rounded-xl p-5 flex flex-col justify-between transition group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{s.logo}</span>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {s.reduction} Saved
                  </span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-indigo-400 transition">{s.title}</h3>
                <span className="text-xs text-slate-400">{s.endpoints} Endpoints</span>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                <code className="text-[11px] font-mono text-slate-400">/api/mcp/{s.name}</code>
                <Link
                  href={`/store?q=${s.name}`}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Install &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Code Mode Wins */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">The Core Advantage</span>
          <h2 className="text-3xl font-bold text-white mt-2">Why Splice Beats Traditional MCP</h2>
          <p className="text-sm text-slate-400 mt-2">
            The problem with modern MCP isn’t the APIs—it’s the schemas. Here is how Splice changes the game.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-slate-800 bg-[#0e111a] p-6">
            <div className="h-10 w-10 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-400 mb-4">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Fixed 380-Token Footprint</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Exposing 500 endpoints in normal MCP eats 250,000+ tokens. Splice exposes only 3 tools (<code className="text-indigo-300 font-mono">search</code>, <code className="text-indigo-300 font-mono">describe</code>, <code className="text-indigo-300 font-mono">execute</code>) taking less than 380 tokens.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0e111a] p-6">
            <div className="h-10 w-10 rounded-lg bg-emerald-600/20 flex items-center justify-center text-emerald-400 mb-4">
              <Code2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">One-Turn Data Filtering</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Instead of 100 back-and-forth round trips to paginate and filter users, the model writes a quick <code className="text-emerald-300 font-mono">for</code> loop inside the sandbox. Only the clean result enters your context.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0e111a] p-6">
            <div className="h-10 w-10 rounded-lg bg-violet-600/20 flex items-center justify-center text-violet-400 mb-4">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero-VPC Leak CLI</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Enterprises cannot send internal specs to a public cloud. The <code className="text-violet-300 font-mono">splice serve</code> CLI runs 100% locally inside an air-gapped QuickJS/Node isolate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

