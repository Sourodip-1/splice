'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal, Zap, ArrowUpRight, Copy, Check } from 'lucide-react';
import TokenCalculator from '@/components/TokenCalculator';
import { GrainyHorizonShader } from '@/components/ui/grainy-horizon-shader';
import { HeroLotusDome } from '@/components/svg/HeroLotusDome';
import { JaliDivider } from '@/components/svg/JaliDivider';
import { ProtocolMandalaDiagram, QuickJSYantraFortressDiagram, CoWorkLoomDiagram } from '@/components/svg/TeardownDiagrams';
import { YantraSearchReticle, AgniExecuteCore, SutraSchemaScroll, RangoliStars } from '@/components/svg/IndianIcons';

const FEATURED_SPLICES = [
  { name: 'stripe', title: 'Stripe Payments', endpoints: 612, reduction: '99.9%', logo: '💳', category: 'Billing' },
  { name: 'github', title: 'GitHub v3 REST', endpoints: 845, reduction: '99.9%', logo: '🐙', category: 'DevOps' },
  { name: 'slack', title: 'Slack Web API', endpoints: 174, reduction: '99.6%', logo: '💬', category: 'Comms' },
  { name: 'cloudflare', title: 'Cloudflare API', endpoints: 310, reduction: '99.8%', logo: '☁️', category: 'Cloud' },
  { name: 'linear', title: 'Linear Issues', endpoints: 140, reduction: '99.4%', logo: '📐', category: 'DevTools' },
  { name: 'twilio', title: 'Twilio Voice & SMS', endpoints: 320, reduction: '99.8%', logo: '📞', category: 'Comms' },
  { name: 'supabase', title: 'Supabase Data API', endpoints: 95, reduction: '99.1%', logo: '⚡', category: 'Database' },
  { name: 'resend', title: 'Resend Transactional', endpoints: 24, reduction: '97.2%', logo: '📧', category: 'Comms' },
];

export default function HomePage() {
  const [activeProtocolTab, setActiveProtocolTab] = useState<'search' | 'describe' | 'execute'>('search');
  const [copiedCli, setCopiedCli] = useState(false);

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx @postpipe/splice serve ./internal-api.json --port 8080 --safe-only');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="relative">
      {/* Editorial Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-6 sm:pt-8 pb-20 text-center overflow-hidden">
        {/* Background Spirograph Lotus Dome with Enlarged Lotus Star */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-center pointer-events-none overflow-hidden select-none z-0">
          <HeroLotusDome className="w-full max-w-5xl mx-auto h-auto text-achromatic-ink opacity-65 dark:opacity-75" />
        </div>

        {/* Grainy Horizon Shader (kilo/ui) on top of the SVG to cleanly dissolve the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-64 sm:h-72 md:h-80 pointer-events-none z-[1] overflow-hidden">
          <GrainyHorizonShader
            color="#ea580c"
            secondaryColor="#f59e0b"
            glowIntensity={1.1}
            glowSpread={1}
            grain={0.16}
            liquidCursor={true}
            cursorIntensity={1.05}
            bgColor="transparent"
            className="w-full h-full bg-transparent"
          />
          {/* Feathering gradient so bottom edge seamlessly transitions into page background */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-achromatic-bg to-transparent pointer-events-none opacity-90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Clearance so the enlarged Lotus Star sits cleanly above the headline with zero overlap */}
          <div className="h-44 sm:h-48 md:h-52 pointer-events-none" />

          <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-achromatic-ink leading-[1.08]">
            The Registry &amp; Engine for{' '}
            <span className="italic text-saffron font-editorial">Thin MCPs</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto font-sans text-sm sm:text-base text-achromatic-muted leading-relaxed">
            Stop dumping 50,000 tokens of JSON schemas into your model. Splice compiles your entire API into a{' '}
            <strong className="text-achromatic-ink font-medium">3-tool Code Mode server</strong> consuming{' '}
            <span className="text-saffron font-medium">under 380 tokens.</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs">
            <Link
              href="/store"
              className="px-6 py-2.5 bg-saffron hover:bg-saffron-hover text-white font-semibold rounded-sm transition flex items-center gap-2 shadow-none"
            >
              <span>Browse 1,028+ Store</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/playground"
              className="px-5 py-2.5 border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink font-mono rounded-sm transition flex items-center gap-2"
            >
              <span className="text-achromatic-muted">&gt;_</span>
              <span>Agent Playground</span>
            </Link>
            <a
              href="#calculator"
              className="px-5 py-2.5 border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink rounded-sm transition"
            >
              <span>Test Token Diet</span>
            </a>
          </div>

          {/* Local CLI Banner */}
          <div
            onClick={handleCopyCli}
            className="mt-8 inline-flex items-center gap-3 border border-achromatic-border bg-achromatic-surface px-4 py-2 font-mono text-xs rounded-sm cursor-pointer hover:border-achromatic-ink transition"
            title="Click to copy CLI command"
          >
            <span className="text-saffron font-bold">$</span>
            <code className="text-achromatic-ink">npx @postpipe/splice serve ./openapi.json</code>
            <span className="px-2 py-0.5 border border-achromatic-border bg-achromatic-elevated text-[10px] tracking-wider uppercase text-achromatic-muted font-mono rounded-xs">
              AIR-GAPPED QUICKJS
            </span>
            {copiedCli && <Check className="h-3.5 w-3.5 text-emerald-500 ml-1" />}
          </div>
        </div>
      </section>

      {/* Jali Divider */}
      <JaliDivider />

      {/* Popular Pre-Compiled Splices */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-saffron font-bold">Featured Catalog</span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-achromatic-ink mt-1">Pre-Compiled Thin Splices</h2>
            <p className="text-xs text-achromatic-muted mt-1 font-mono">
              Ready to paste into Claude Desktop, Cursor, or your local terminal.
            </p>
          </div>

          <Link
            href="/store"
            className="text-xs font-mono text-saffron hover:underline flex items-center gap-1 shrink-0"
          >
            <span>View all 1,028+ servers &rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_SPLICES.map((s) => (
            <div key={s.name} className="flat-card p-5 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl p-1.5 border border-achromatic-border bg-achromatic-elevated">{s.logo}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                    {s.reduction} Saved
                  </span>
                </div>
                <h3 className="font-sans font-bold text-achromatic-ink group-hover:text-saffron transition">{s.title}</h3>
                <span className="text-xs font-mono text-achromatic-muted">{s.endpoints} Endpoints</span>
              </div>

              <div className="mt-5 pt-3 border-t border-achromatic-border flex items-center justify-between">
                <code className="text-[11px] font-mono text-achromatic-muted">/{s.name}</code>
                <Link
                  href={`/store?q=${s.name}`}
                  className="text-xs font-mono font-bold text-achromatic-ink hover:text-saffron flex items-center gap-1"
                >
                  <span>Install</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jali Divider */}
      <JaliDivider />

      {/* Token Calculator Section */}
      <section id="calculator" className="mx-auto max-w-5xl px-6 py-16">
        <TokenCalculator />
      </section>

      {/* Jali Divider */}
      <JaliDivider />

      {/* 3-Tool Protocol Explorer */}
      <section id="protocol" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-saffron font-bold">Protocol Architecture</span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink mt-2">
            The 3-Tool Code Mode Runtime
          </h2>
          <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
            How Splice replaces 500 endpoint tools with 3 universal primitives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Protocol Mandala */}
          <div className="lg:col-span-5 p-6 border border-achromatic-border bg-achromatic-surface flex flex-col items-center justify-center">
            <ProtocolMandalaDiagram className="w-full max-w-xs h-auto text-achromatic-muted mb-4" />
            <div className="grid grid-cols-3 gap-2 w-full pt-4 border-t border-achromatic-border text-center font-mono text-xs">
              <div className="p-2 border border-achromatic-border bg-achromatic-elevated">
                <span className="text-[10px] text-achromatic-muted block">01</span>
                <strong className="text-achromatic-ink text-[11px]">SEARCH</strong>
              </div>
              <div className="p-2 border border-achromatic-border bg-achromatic-elevated">
                <span className="text-[10px] text-achromatic-muted block">02</span>
                <strong className="text-achromatic-ink text-[11px]">DESCRIBE</strong>
              </div>
              <div className="p-2 border border-achromatic-border bg-saffron/10 text-saffron">
                <span className="text-[10px] text-saffron/80 block">03</span>
                <strong className="text-saffron text-[11px]">EXECUTE</strong>
              </div>
            </div>
          </div>

          {/* Right: Interactive Tabs & Schemas */}
          <div className="lg:col-span-7 border border-achromatic-border bg-achromatic-surface p-6">
            <div className="flex items-center gap-2 border-b border-achromatic-border pb-4 mb-4">
              <button
                onClick={() => setActiveProtocolTab('search')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'search'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                01 search()
              </button>
              <button
                onClick={() => setActiveProtocolTab('describe')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'describe'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                02 describe()
              </button>
              <button
                onClick={() => setActiveProtocolTab('execute')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'execute'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                03 execute()
              </button>
            </div>

            {activeProtocolTab === 'search' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-saffron">
                  <YantraSearchReticle className="h-4 w-4 text-saffron" />
                  <strong className="text-achromatic-ink">In-Sandbox Predicate Filtering</strong>
                </div>
                <p className="text-achromatic-muted text-xs leading-relaxed">
                  Instead of polluting context with 500 endpoint schemas, the model passes a JavaScript filter function to discover exact IDs on demand.
                </p>
                <div className="p-3 border border-achromatic-border bg-achromatic-bg text-achromatic-ink">
                  <pre className="text-[11px]">
{`// Model calls search tool:
search({ predicate: "e => e.tags.includes('charges') && e.method === 'POST'" })

// Result:
[{ "id": "createCharge", "path": "/v1/charges", "summary": "Create a charge" }]`}
                  </pre>
                </div>
              </div>
            )}

            {activeProtocolTab === 'describe' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-achromatic-ink">
                  <SutraSchemaScroll className="h-4 w-4 text-achromatic-ink" />
                  <strong className="text-achromatic-ink">Just-In-Time TypeScript Signatures</strong>
                </div>
                <p className="text-achromatic-muted text-xs leading-relaxed">
                  Fetches the compact TypeScript interface for only the specific endpoint the agent needs.
                </p>
                <div className="p-3 border border-achromatic-border bg-achromatic-bg text-achromatic-ink">
                  <pre className="text-[11px]">
{`// Model inspects createCharge:
describe({ id: "createCharge" })

// Result:
interface CreateChargeParams {
  amount: number;       // in cents
  currency: string;     // e.g. "usd"
  customer?: string;
}`}
                  </pre>
                </div>
              </div>
            )}

            {activeProtocolTab === 'execute' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-saffron">
                  <AgniExecuteCore className="h-4 w-4 text-saffron" />
                  <strong className="text-saffron">One-Turn Sandbox Loop Execution</strong>
                </div>
                <p className="text-achromatic-muted text-xs leading-relaxed">
                  The model writes an async function. Pagination, sorting, and field-extraction happen inside the isolated sandbox—never leaking intermediate rows into context.
                </p>
                <div className="p-3 border border-achromatic-border bg-achromatic-bg text-achromatic-ink">
                  <pre className="text-[11px]">
{`// Model writes loop inside sandbox:
execute({
  code: \`
    const repos = await client.listUserRepos({ username: "octocat" });
    return repos.filter(r => r.stargazers_count > 50).map(r => r.name);
  \`
})

// Result: ["Spoon-Knife", "Hello-World"] (Only clean answers enter context!)`}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Jali Divider */}
      <JaliDivider />

      {/* CoWork & Enterprise CLI Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-saffron font-bold">Enterprise & Multi-Agent</span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink mt-2">
            CoWork Loom & Air-Gapped CLI
          </h2>
          <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
            Zero cloud egress. Zero credential leaks. Multi-API sandboxes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: CoWork Loom */}
          <div className="flat-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-saffron uppercase">Multi-Splicing Engine</span>
                <span className="text-[10px] font-mono px-2 py-0.5 border border-achromatic-border bg-achromatic-elevated text-achromatic-muted">
                  Cross-API Sandbox
                </span>
              </div>
              <h3 className="font-sans font-bold text-achromatic-ink text-lg">CoWork Multi-Splicing Loom</h3>
              <p className="text-xs text-achromatic-muted mt-2 leading-relaxed font-mono">
                Combine Stripe + Slack + GitHub into one unified QuickJS sandbox. Cross-API pipelines execute in 1 turn without inter-agent context roundtrips.
              </p>
              <div className="mt-4 p-3 border border-achromatic-border bg-achromatic-bg">
                <CoWorkLoomDiagram className="w-full h-auto text-achromatic-muted" />
              </div>
            </div>
          </div>

          {/* Card 2: QuickJS Yantra Fortress */}
          <div className="flat-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-emerald-500 uppercase">Edge Security</span>
                <span className="text-[10px] font-mono px-2 py-0.5 border border-achromatic-border bg-achromatic-elevated text-achromatic-muted">
                  Zero VPC Leak
                </span>
              </div>
              <h3 className="font-sans font-bold text-achromatic-ink text-lg">QuickJS Yantra Fortress</h3>
              <p className="text-xs text-achromatic-muted mt-2 leading-relaxed font-mono">
                Hardened isolate with 150ms CPU ceiling, 16MB heap cap, and strict edge credential cloaking. Tokens and keys are injected at edge proxy—never exposed to the LLM.
              </p>
              <div className="mt-4 p-3 border border-achromatic-border bg-achromatic-bg">
                <QuickJSYantraFortressDiagram className="w-full h-auto text-achromatic-muted" />
              </div>
            </div>

            {/* CLI Snippet */}
            <div className="mt-6 pt-4 border-t border-achromatic-border flex items-center justify-between gap-2">
              <code className="text-[11px] font-mono text-achromatic-ink truncate">
                npx @postpipe/splice serve ./internal-api.json --safe-only
              </code>
              <button
                onClick={handleCopyCli}
                className="px-2.5 py-1.5 border border-achromatic-border bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-ink text-xs font-mono transition shrink-0"
              >
                {copiedCli ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Jali Divider */}
      <JaliDivider className="mb-0" />
    </div>
  );
}
