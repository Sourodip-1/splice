'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { OrchidDuskArchCard } from '@/components/svg/OrchidDuskArchCard';
import { smoothSpring } from '@/lib/animate-ui';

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
  return (
    <div className="w-full">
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
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-saffron uppercase tracking-widest">
              <span>✦</span>
              <span>Benchmark Comparison</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[46px] font-normal text-achromatic-ink tracking-tight leading-[1.18]">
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
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
