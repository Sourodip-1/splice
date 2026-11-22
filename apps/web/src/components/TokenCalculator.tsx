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
      'Traditional MCP dumps 380,000+ tokens of raw JSON into prompt context. Splice compiles the entire schema down to 380 tokens.',
  },
  {
    title: 'Multi-API Braid Concurrency',
    description:
      'Concurrently splice Stripe, GitHub, Slack, and any OpenAPI server into a single session without context exhaustion.',
  },
  {
    title: '1-Turn Sandboxed Execution',
    description:
      'Agents write JavaScript to filter, transform, and chain endpoints inside an air-gapped QuickJS isolate in < 14ms.',
  },
];

export default function TokenComparisonSection() {
  return (
    <div className="w-full">
      {/* 
        Single-Screen Viewport Framing:
        - Compact high-density left column with crisp typography, tighter spacing, and bottom-aligned pill CTA
        - Right: Elegant OrchidDuskArchCard sized to fit comfortably in a single screen frame
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-end">
        {/* Left Column */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between space-y-4 sm:space-y-4.5">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={smoothSpring}
            className="space-y-1.5"
          >
            <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-bold text-saffron uppercase tracking-widest">
              <span>✦</span>
              <span>Benchmark Comparison</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] font-normal text-achromatic-ink tracking-tight leading-tight">
              The Token Diet Difference
            </h2>
            <p className="text-xs text-achromatic-muted font-mono leading-relaxed max-w-lg">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </motion.div>

          {/* 3 Numbered Value Pillars */}
          <div className="space-y-2.5 sm:space-y-3">
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ ...smoothSpring, delay: 0.06 * (idx + 1) }}
                className="space-y-0.5"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-bold text-saffron shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-sm sm:text-[15px] text-achromatic-ink leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-achromatic-muted leading-relaxed font-sans pl-5 max-w-lg">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Clean 3-API Comparison Stats Container (Compact) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ ...smoothSpring, delay: 0.24 }}
            className="rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/40 p-2.5 sm:p-3 grid grid-cols-3 gap-2 text-center font-mono max-w-lg shadow-xs hover:border-black/20 dark:hover:border-white/20 transition-colors"
          >
            <div className="space-y-0.5">
              <span className="text-[9px] sm:text-[10px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                STRIPE API
              </span>
              <div className="text-xs sm:text-[13px] font-bold text-achromatic-ink">
                367k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-[9px] sm:text-[10px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                GITHUB V3
              </span>
              <div className="text-xs sm:text-[13px] font-bold text-achromatic-ink">
                507k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-[9px] sm:text-[10px] text-achromatic-muted uppercase tracking-wider block font-semibold">
                SLACK WEB
              </span>
              <div className="text-xs sm:text-[13px] font-bold text-achromatic-ink">
                104k <span className="text-achromatic-muted font-normal mx-0.5">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.6%
              </span>
            </div>
          </motion.div>

          {/* Solid White/Ink Pill Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ ...smoothSpring, delay: 0.3 }}
            className="pt-0.5"
          >
            <Link
              href="/store"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs transition-all duration-200 shadow-xs hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore 1,028+ Production Schemas</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Compact OrchidDuskArchCard (Bottom-aligned with button, fits single screen) */}
        <div className="lg:col-span-6 xl:col-span-6 flex items-end justify-center w-full">
          <OrchidDuskArchCard className="w-full aspect-[4/3.5] max-h-[440px] rounded-[20px] sm:rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
