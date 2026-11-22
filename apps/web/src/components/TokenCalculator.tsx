'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Check, ShieldCheck } from 'lucide-react';
import { StripeIcon, GitHubIcon, SlackIcon } from '@/components/svg/McpBrandIcons';
import { SpliceCoworkLoomSvg } from '@/components/svg/SpliceCoworkLoom';
import { rubberySpring } from '@/lib/animate-ui';

interface ComparisonItem {
  name: string;
  endpoints: number;
  rawTokens: number;
  spliceTokens: number;
  savings: string;
  icon: React.ReactNode;
}

const COMPARISON_DATA: ComparisonItem[] = [
  {
    name: 'Stripe Payments',
    endpoints: 612,
    rawTokens: 367200,
    spliceTokens: 380,
    savings: '99.9%',
    icon: <StripeIcon className="w-4 h-4" />,
  },
  {
    name: 'GitHub v3 REST',
    endpoints: 845,
    rawTokens: 507000,
    spliceTokens: 380,
    savings: '99.9%',
    icon: <GitHubIcon className="w-4 h-4" />,
  },
  {
    name: 'Slack Web API',
    endpoints: 174,
    rawTokens: 104400,
    spliceTokens: 380,
    savings: '99.6%',
    icon: <SlackIcon className="w-4 h-4" />,
  },
];

export default function TokenComparisonSection() {
  return (
    <div className="w-full space-y-6">
      {/* Clean, Non-Overwhelming Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.06] dark:border-white/[0.06]">
        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-achromatic-ink tracking-tight">
            The Token Diet Difference
          </h2>
          <p className="text-xs sm:text-sm text-achromatic-muted mt-1.5 font-mono">
            Traditional raw OpenAPI schema dumps vs. Splice 3-tool lean isolates across 3 major APIs.
          </p>
        </div>

        <motion.div whileHover={{ x: 2, transition: rubberySpring }}>
          <Link
            href="/store"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-saffron hover:underline shrink-0"
          >
            <span>Explore 1,028+ Servers</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>

      {/* Main 2-Column Comparison Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: 3-API Comparison Table */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/90 overflow-hidden">
          {/* Table Header */}
          <div className="p-4 sm:p-5 border-b border-black/[0.06] dark:border-white/[0.06] bg-achromatic-elevated/40 flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-achromatic-muted font-bold">
              3-API Benchmark Teardown
            </span>
            <span className="text-[11px] font-mono text-saffron font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-saffron" />
              <span>Zero JSON Prompt Dumps</span>
            </span>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
            {/* Header Row */}
            <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5 text-[10px] font-mono uppercase tracking-wider text-achromatic-muted font-bold bg-achromatic-bg/50">
              <div className="col-span-5">API & Endpoints</div>
              <div className="col-span-3 text-right">Raw MCP Bloat</div>
              <div className="col-span-2 text-right">Splice</div>
              <div className="col-span-2 text-right">Saved</div>
            </div>

            {/* 3 API Rows */}
            {COMPARISON_DATA.map((item) => (
              <div
                key={item.name}
                className="grid grid-cols-12 items-center px-4 sm:px-5 py-3.5 text-xs font-mono transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
              >
                {/* API Name + Icon */}
                <div className="col-span-5 flex items-center gap-2.5 min-w-0 pr-2">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="font-sans font-bold text-xs sm:text-sm text-achromatic-ink block truncate">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-achromatic-muted block font-mono">
                      {item.endpoints} endpoints
                    </span>
                  </div>
                </div>

                {/* Raw MCP Tokens */}
                <div className="col-span-3 text-right">
                  <span className="text-red-500/90 font-bold block">
                    ~{Math.round(item.rawTokens / 1000)}k tok
                  </span>
                  <span className="text-[9px] text-achromatic-muted block line-through hidden sm:block">
                    {item.rawTokens.toLocaleString()}
                  </span>
                </div>

                {/* Splice Tokens */}
                <div className="col-span-2 text-right">
                  <span className="text-emerald-500 font-bold block">
                    {item.spliceTokens} tok
                  </span>
                  <span className="text-[9px] text-emerald-500/70 block hidden sm:block">
                    3 tools
                  </span>
                </div>

                {/* Reduction Badge */}
                <div className="col-span-2 text-right">
                  <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                    {item.savings}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Combined Total Summary Row */}
          <div className="p-4 sm:p-5 border-t border-black/[0.08] dark:border-white/[0.08] bg-achromatic-elevated/60">
            <div className="grid grid-cols-12 items-center text-xs font-mono">
              <div className="col-span-5">
                <span className="font-bold text-achromatic-ink text-xs sm:text-sm block">
                  All 3 Combined
                </span>
                <span className="text-[10px] text-achromatic-muted block">
                  1,631 total endpoints
                </span>
              </div>
              <div className="col-span-3 text-right">
                <span className="text-red-500 font-bold text-xs sm:text-sm block">
                  ~978k tok
                </span>
                <span className="text-[9px] text-red-500/80 block uppercase">
                  Context Overflow
                </span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-emerald-500 font-bold text-xs sm:text-sm block">
                  1,140 tok
                </span>
                <span className="text-[9px] text-emerald-500/80 block uppercase">
                  &lt; 0.6% Context
                </span>
              </div>
              <div className="col-span-2 text-right">
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 bg-saffron text-white shadow-xs">
                  -99.9%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Splicing CoWork Loom */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/90 p-5 sm:p-6 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="text-[11px] font-mono uppercase tracking-widest text-achromatic-muted font-bold">
              Multi-API Braid Architecture
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-500 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Concurrently Spliced</span>
            </span>
          </div>

          {/* Animated CoWork Loom SVG */}
          <div className="py-4 my-auto flex items-center justify-center">
            <SpliceCoworkLoomSvg className="w-full max-w-[480px] h-auto text-achromatic-ink" />
          </div>

          {/* Bottom Architecture Indicators */}
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.06] grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-2 border border-black/[0.06] dark:border-white/[0.06] bg-achromatic-elevated/40">
              <span className="text-[10px] text-achromatic-muted block uppercase">Runtime Protocol</span>
              <span className="text-[11px] text-achromatic-ink font-bold block truncate">
                3 Tools: search · desc · exec
              </span>
            </div>
            <div className="p-2 border border-black/[0.06] dark:border-white/[0.06] bg-achromatic-elevated/40">
              <span className="text-[10px] text-achromatic-muted block uppercase">Execution Latency</span>
              <span className="text-[11px] text-saffron font-bold block truncate">
                &lt; 14ms QuickJS Isolate
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Retain alias for backward compatibility
export const TokenCalculator = TokenComparisonSection;
