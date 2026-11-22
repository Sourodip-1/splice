'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  FourPointSparkle,
  KolamArchBackdrop,
  GrainNoiseOverlay,
} from '@/components/svg/ArtisanalEmblems';
import { SpliceCoworkLoomSvg } from '@/components/svg/SpliceCoworkLoom';
import { rubberySpring } from '@/lib/animate-ui';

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
      {/* 2-Column Comparison Layout (Modeled after Image 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Artisanal Periwinkle Visual Card with Loom & Arch Backdrop */}
        <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl border border-black/[0.08] dark:border-white/[0.08] overflow-hidden p-6 sm:p-8 flex flex-col justify-between min-h-[380px] sm:min-h-[440px] bg-gradient-to-br from-[#E2ECFE] via-[#D3E2FD] to-[#B8D3FC] dark:from-[#112347] dark:via-[#0D1B37] dark:to-[#081226] shadow-sm">
          {/* Subtle Grain Overlay */}
          <GrainNoiseOverlay opacity={0.22} />

          {/* Background Kolam Arch Backdrop */}
          <div className="absolute inset-x-0 bottom-0 h-48 sm:h-56 pointer-events-none z-0">
            <KolamArchBackdrop className="w-full h-full text-white/35 dark:text-blue-200/10" />
          </div>

          {/* Top Card Badge */}
          <div className="relative z-20 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white/70 dark:bg-white/10 text-achromatic-ink backdrop-blur-sm border border-white/40 dark:border-white/10 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
              Multi-API Splicing Loom
            </span>
            <span className="text-[10px] font-mono text-achromatic-ink/70 font-semibold">
              3 APIs → 1 Isolate
            </span>
          </div>

          {/* Centered CoWork Multi-Splicing Loom SVG */}
          <div className="relative z-20 my-auto py-4 flex items-center justify-center">
            <div className="w-full max-w-[440px] drop-shadow-sm text-achromatic-ink">
              <SpliceCoworkLoomSvg className="w-full h-auto" />
            </div>
          </div>

          {/* Bottom Card Summary */}
          <div className="relative z-20 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-achromatic-ink/80 font-medium">
            <span>Air-Gapped QuickJS</span>
            <span className="text-saffron font-bold">99.9% Token Compression</span>
          </div>
        </div>

        {/* Right Column: Editorial Value Pillars & Action */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FourPointSparkle className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
                Benchmark Comparison
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink tracking-tight">
              The Token Diet Difference
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </div>

          {/* 3 Value Pillars with Four-Point Sparkles (Modeled directly on Image 2) */}
          <div className="space-y-6">
            {VALUE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <div className="mt-1 shrink-0">
                  <FourPointSparkle className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-achromatic-ink leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed font-sans max-w-xl">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Concise 3-API Comparison Stats Bar */}
          <div className="p-3 sm:p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/60 backdrop-blur-sm grid grid-cols-3 gap-2 text-center font-mono">
            <div className="space-y-0.5">
              <span className="text-[10px] text-achromatic-muted uppercase block">Stripe</span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                367k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>
            <div className="space-y-0.5 border-x border-black/[0.06] dark:border-white/[0.06]">
              <span className="text-[10px] text-achromatic-muted uppercase block">GitHub</span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                507k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-achromatic-muted uppercase block">Slack</span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                104k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.6%
              </span>
            </div>
          </div>

          {/* Pill Action Button (Matching Image 2) */}
          <div className="pt-2">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/store"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm"
              >
                <span>Explore 1,028+ Production Schemas</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
