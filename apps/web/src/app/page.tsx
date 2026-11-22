'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal, Zap, ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TokenCalculator from '@/components/TokenCalculator';
import { HeroLotusDome, HeroLotusStar } from '@/components/svg/HeroLotusDome';
import { JaliDivider } from '@/components/svg/JaliDivider';
import { ZariButton, KolamButton, KolamCliButton } from '@/components/CraftButtons';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { ProtocolMandalaDiagram, QuickJSYantraFortressDiagram, CoWorkLoomDiagram } from '@/components/svg/TeardownDiagrams';
import { YantraSearchReticle, AgniExecuteCore, SutraSchemaScroll, RangoliStars } from '@/components/svg/IndianIcons';
import { rubberySpring, bouncySpring, smoothSpring, staggerContainerVariants } from '@/lib/animate-ui';

const FEATURED_SPLICES = [
  { name: 'stripe', title: 'Stripe Payments', endpoints: 612, reduction: '99.9%', category: 'Billing' },
  { name: 'github', title: 'GitHub v3 REST', endpoints: 845, reduction: '99.9%', category: 'DevOps' },
  { name: 'slack', title: 'Slack Web API', endpoints: 174, reduction: '99.6%', category: 'Comms' },
  { name: 'cloudflare', title: 'Cloudflare API', endpoints: 310, reduction: '99.8%', category: 'Cloud' },
  { name: 'linear', title: 'Linear Issues', endpoints: 140, reduction: '99.4%', category: 'DevTools' },
  { name: 'twilio', title: 'Twilio Voice & SMS', endpoints: 320, reduction: '99.8%', category: 'Comms' },
  { name: 'supabase', title: 'Supabase Data API', endpoints: 95, reduction: '99.1%', category: 'Database' },
  { name: 'resend', title: 'Resend Transactional', endpoints: 24, reduction: '97.2%', category: 'Comms' },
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
      <section className="relative mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16 pb-20 text-center overflow-hidden">
        {/* Background Spirograph Lotus Dome Framing the Headline */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-center pointer-events-none overflow-hidden select-none z-0">
          <HeroLotusDome className="w-full max-w-5xl mx-auto h-auto text-achromatic-ink opacity-65 dark:opacity-75" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={smoothSpring}
            className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-achromatic-ink leading-[1.12]"
          >
            {/* Perfectly Symmetrical 3-Column Grid guarantees the Star is at EXACTLY 50% dead-center of the Dome Apex */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 md:gap-4 w-full">
              <span className="text-right whitespace-nowrap">The Registry</span>
              <motion.div
                whileHover={{ rotate: 180, scale: 1.25, transition: rubberySpring }}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 align-middle shrink-0 mx-auto cursor-pointer"
              >
                <HeroLotusStar className="w-full h-full" />
              </motion.div>
              <span className="text-left whitespace-nowrap">Engine for</span>
            </div>
            <span className="block italic text-saffron font-editorial mt-1 text-center">
              Thin MCPs
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothSpring, delay: 0.1 }}
            className="mt-6 max-w-2xl mx-auto font-sans text-sm sm:text-base text-achromatic-muted leading-relaxed"
          >
            Stop dumping 50,000 tokens of JSON schemas into your model. Splice compiles your entire API into a{' '}
            <strong className="text-achromatic-ink font-medium">3-tool Code Mode server</strong> consuming{' '}
            <span className="text-saffron font-medium">under 380 tokens.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothSpring, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <ZariButton href="/store">
              Browse 1,028+ Store
            </ZariButton>
            <KolamButton href="/playground" className="font-mono">
              <span className="text-saffron font-bold">&gt;_</span>
              <span>Agent Playground</span>
            </KolamButton>
            <KolamButton href="#calculator">
              <span>Test Token Diet</span>
            </KolamButton>
          </motion.div>

          {/* Local CLI Command Banner (Kolam Artisanal Treatment) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothSpring, delay: 0.24 }}
            className="mt-8 flex items-center justify-center"
          >
            <KolamCliButton command="npx @postpipe/splice serve ./openapi.json" />
          </motion.div>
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

          <motion.div whileHover={{ x: 3, transition: rubberySpring }}>
            <Link
              href="/store"
              className="text-xs font-mono text-saffron hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View all 1,028+ servers &rarr;</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {FEATURED_SPLICES.map((s) => (
            <motion.div
              key={s.name}
              whileHover={{ y: -5, scale: 1.025, transition: rubberySpring }}
              whileTap={{ scale: 0.97, transition: bouncySpring }}
              className="flat-card p-5 flex flex-col justify-between group cursor-pointer shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <motion.div
                    whileHover={{ rotate: [-3, 3, 0], scale: 1.15, transition: rubberySpring }}
                    className="p-2 border border-achromatic-border bg-achromatic-elevated inline-flex items-center justify-center shrink-0"
                  >
                    {getMcpIcon(s.name, "w-6 h-6")}
                  </motion.div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                    {s.reduction} Saved
                  </span>
                </div>
                <h3 className="font-sans font-bold text-achromatic-ink group-hover:text-saffron transition-colors">{s.title}</h3>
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
            </motion.div>
          ))}
        </motion.div>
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
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveProtocolTab('search')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'search'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                01 search()
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveProtocolTab('describe')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'describe'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                02 describe()
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveProtocolTab('execute')}
                className={`px-3 py-1.5 text-xs font-mono transition border ${
                  activeProtocolTab === 'execute'
                    ? 'border-saffron bg-saffron text-white font-bold'
                    : 'border-achromatic-border text-achromatic-muted hover:text-achromatic-ink'
                }`}
              >
                03 execute()
              </motion.button>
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
