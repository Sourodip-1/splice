'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { OrchidDuskArchCard } from '@/components/svg/OrchidDuskArchCard';
import { smoothSpring } from '@/lib/animate-ui';

interface ApiBenchmark {
  name: string;
  endpoints: number;
  nativeTokens: number;
  spliceTokens: number;
  savedPercent: string;
}

const API_BENCHMARKS: ApiBenchmark[] = [
  { name: 'GitHub v3 REST', endpoints: 642, nativeTokens: 507000, spliceTokens: 380, savedPercent: '99.9%' },
  { name: 'Stripe Payments', endpoints: 486, nativeTokens: 367000, spliceTokens: 380, savedPercent: '99.9%' },
  { name: 'Kubernetes API', endpoints: 410, nativeTokens: 312000, spliceTokens: 380, savedPercent: '99.9%' },
  { name: 'Google Workspace', endpoints: 265, nativeTokens: 194000, spliceTokens: 380, savedPercent: '99.8%' },
  { name: 'Slack Web API', endpoints: 158, nativeTokens: 104000, spliceTokens: 380, savedPercent: '99.6%' },
];

const STACK_SCALING = [
  { servers: '1 MCP', native: 104000, splice: 380 },
  { servers: '3 MCPs', native: 412000, splice: 640 },
  { servers: '5 MCPs', native: 780000, splice: 890 },
  { servers: '10 MCPs', native: 1480000, splice: 1180 },
  { servers: '20 MCPs', native: 2840000, splice: 1460 },
];

interface ValuePillar {
  title: string;
  description: string;
}

const VALUE_PILLARS: ValuePillar[] = [
  {
    title: '99.9% Context Window Diet',
    description:
      'Traditional MCP dumps 380k+ tokens of raw JSON schemas into your prompt. Splice compiles it down to 380 tokens.',
  },
  {
    title: 'Multi-API Braid Concurrency',
    description:
      'Concurrently splice Stripe, GitHub, and Slack into one sandbox session without context exhaustion.',
  },
  {
    title: '1-Turn Sandboxed Execution',
    description:
      'Agents filter, transform, and chain endpoints inside an air-gapped QuickJS isolate in < 14ms.',
  },
];

export default function TokenComparisonSection() {
  const [chartView, setChartView] = useState<'apis' | 'scaling'>('apis');
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const maxNative = Math.max(...API_BENCHMARKS.map((b) => b.nativeTokens));

  return (
    <div className="w-full space-y-14 sm:space-y-16">
      {/* 
        Spacious, Airy 2-Column Comparison:
        - Left: Benchmark Kicker, Headline, Subtitle, Numbered Pillars (01, 02, 03) with generous line gaps, Comparison Stats Box, and Pill CTA
        - Right: Expansive OrchidDuskArchCard bottom-aligned with the Explore button and soft ambient glow behind it
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-end">
        {/* Left Column */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between space-y-7 sm:space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={smoothSpring}
            className="space-y-2.5"
          >
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[46px] font-semibold text-achromatic-ink tracking-[-0.03em] leading-[1.14]">
              The Token Diet Difference
            </h2>
            <p className="text-sm text-achromatic-muted font-mono leading-relaxed max-w-xl">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </motion.div>

          {/* 3 Numbered Value Pillars with Generous Line Gaps */}
          <div className="space-y-6 sm:space-y-7">
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ ...smoothSpring, delay: 0.08 * (idx + 1) }}
                className="space-y-1.5"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-sm font-bold text-saffron shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-base sm:text-lg text-achromatic-ink leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-achromatic-muted leading-relaxed font-sans pl-6 max-w-xl">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Clean 3-API Comparison Stats Container */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ ...smoothSpring, delay: 0.3 }}
            className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/40 p-4 sm:p-5 grid grid-cols-3 gap-3 text-center font-mono max-w-xl shadow-xs hover:border-black/20 dark:hover:border-white/20 transition-colors"
          >
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                STRIPE API
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                367k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                GITHUB V3
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                507k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                SLACK WEB
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                104k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.6%
              </span>
            </div>
          </motion.div>

          {/* Solid White/Ink Pill Action Button (Bottom Baseline Alignment) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ ...smoothSpring, delay: 0.38 }}
            className="pt-1"
          >
            <Link
              href="/store"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore 1,028+ Production Schemas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Direct, Large OrchidDuskArchCard with Ambient Soft Glow Spread Behind */}
        <div className="lg:col-span-6 xl:col-span-6 flex items-end justify-center w-full">
          <div className="group relative w-full flex items-end justify-center isolate">
            {/* Ambient Soft Glow Spread — Strictly BEHIND Orchid Card */}
            <div
              className="pointer-events-none absolute -inset-4 sm:-inset-8 rounded-[36px] sm:rounded-[44px] blur-3xl sm:blur-[52px] opacity-65 dark:opacity-45 group-hover:opacity-95 group-hover:blur-[60px] transition-all duration-700 -z-10"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 40%, rgba(192,148,232,0.8) 0%, rgba(220,185,245,0.45) 45%, rgba(192,148,232,0) 74%)',
              }}
              aria-hidden="true"
            />
            <OrchidDuskArchCard className="w-full aspect-[4/3.75] max-h-[520px] rounded-[24px] sm:rounded-[32px] relative z-10" />
          </div>
        </div>
      </div>

      {/* Extended Themed Comparison Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={smoothSpring}
        className="rounded-3xl border border-achromatic-border bg-achromatic-surface p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-achromatic-border">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-saffron font-semibold block">
              Context Footprint
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink mt-1">
              Traditional JSON Dumps vs. Splice Code Mode
            </h3>
          </div>

          {/* Clean View Toggle */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-achromatic-border bg-achromatic-bg p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setChartView('apis')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                chartView === 'apis'
                  ? 'bg-achromatic-surface text-achromatic-ink font-semibold border border-achromatic-border shadow-2xs'
                  : 'text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              By API
            </button>
            <button
              type="button"
              onClick={() => setChartView('scaling')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                chartView === 'scaling'
                  ? 'bg-achromatic-surface text-achromatic-ink font-semibold border border-achromatic-border shadow-2xs'
                  : 'text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              Multi-MCP Scaling
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-achromatic-muted">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-zinc-900/20 dark:bg-white/25 border border-black/10 dark:border-white/15" />
              <span>Traditional MCP (Raw Schema Dump)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-saffron" />
              <span className="text-achromatic-ink font-medium">Splice Code Mode (380–1,460 tokens)</span>
            </span>
          </div>
          <span className="text-[11px]">Tokens injected per prompt turn</span>
        </div>

        {chartView === 'apis' ? (
          <div className="space-y-4 pt-1">
            {API_BENCHMARKS.map((item, idx) => {
              const nativeWidthPct = Math.max(8, Math.round((item.nativeTokens / maxNative) * 100));
              const isHovered = hoveredRow === idx;

              return (
                <div
                  key={item.name}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={`p-3.5 rounded-2xl border transition-colors ${
                    isHovered
                      ? 'border-saffron/40 bg-black/[0.04] dark:bg-white/[0.06]'
                      : 'border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs font-mono">
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-achromatic-ink">{item.name}</span>
                      <span className="text-[11px] text-achromatic-muted">
                        {item.endpoints} endpoints
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-achromatic-muted">
                        {(item.nativeTokens / 1000).toFixed(0)}k
                      </span>
                      <span className="text-zinc-400 dark:text-zinc-500">&rarr;</span>
                      <span className="text-saffron font-bold">{item.spliceTokens} tokens</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        -{item.savedPercent}
                      </span>
                    </div>
                  </div>

                  {/* Dual Proportional Bars */}
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${nativeWidthPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-zinc-900/25 dark:bg-white/25"
                      />
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '1.2%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full min-w-[10px] rounded-full bg-saffron"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="pt-2 space-y-5">
            {/* Themed SVG Scaling Comparison Chart */}
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 760 260"
                className="w-full h-auto min-w-[540px] text-zinc-900 dark:text-zinc-100"
                role="img"
                aria-label="Multi-MCP Token Scaling Comparison Chart"
              >
                <defs>
                  <linearGradient id="splice-native-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Hairlines */}
                {[0, 1, 2, 3, 4].map((step) => {
                  const y = 30 + step * 45;
                  const labelVal = ['2.8M', '2.1M', '1.4M', '700k', '0'][step];
                  return (
                    <g key={step}>
                      <line
                        x1="64"
                        y1={y}
                        x2="720"
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.12"
                        strokeDasharray={step === 4 ? undefined : '4 4'}
                        strokeWidth="1"
                      />
                      <text
                        x="54"
                        y={y + 4}
                        textAnchor="end"
                        fill="currentColor"
                        fillOpacity="0.55"
                        className="font-mono text-[10px]"
                      >
                        {labelVal}
                      </text>
                    </g>
                  );
                })}

                {/* Traditional Linear Context Explosion Area + Line */}
                <g>
                  <path
                    d="M 90 203 L 245 184 L 400 160 L 555 116 L 710 30 L 710 210 L 90 210 Z"
                    fill="url(#splice-native-area)"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    d="M 90 203 L 245 184 L 400 160 L 555 116 L 710 30"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Splice Flat Sub-1.5k Code Mode Line */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  d="M 90 209 L 245 208.5 L 400 208 L 555 207.5 L 710 207"
                  fill="none"
                  stroke="#E85D2A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Data Points & X-Axis Labels */}
                {STACK_SCALING.map((pt, i) => {
                  const x = 90 + i * 155;
                  const nativeY = [203, 184, 160, 116, 30][i];
                  const spliceY = [209, 208.5, 208, 207.5, 207][i];
                  return (
                    <g key={pt.servers}>
                      <circle cx={x} cy={nativeY} r="4" fill="currentColor" fillOpacity="0.55" />
                      <circle cx={x} cy={spliceY} r="4.5" fill="#E85D2A" />
                      <text
                        x={x}
                        y={nativeY - 10}
                        textAnchor="middle"
                        fill="currentColor"
                        fillOpacity="0.6"
                        className="font-mono text-[10px]"
                      >
                        {pt.native >= 1000000
                          ? `${(pt.native / 1000000).toFixed(1)}M`
                          : `${Math.round(pt.native / 1000)}k`}
                      </text>
                      <text
                        x={x}
                        y={236}
                        textAnchor="middle"
                        fill="currentColor"
                        className="font-mono text-[11px] font-semibold"
                      >
                        {pt.servers}
                      </text>
                      <text
                        x={x}
                        y={251}
                        textAnchor="middle"
                        fill="#E85D2A"
                        className="font-mono text-[10px] font-medium"
                      >
                        {pt.splice} tok
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
