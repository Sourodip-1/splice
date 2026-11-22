'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { NoisyDuoToneBg } from '@/components/svg/NoisyDuoToneBg';
import { KolamArchBackdrop } from '@/components/svg/ArtisanalEmblems';
import { SpliceCoworkLoomSvg } from '@/components/svg/SpliceCoworkLoom';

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
        Aligned 2-Column Layout:
        - Texts & Pillars on the LEFT
        - Visual Multi-Splicing Loom Card on the RIGHT
        - Clutter-free: Zero tacky badges or capsules
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Column: Headline, Value Pillars, Comparison Stats & CTA */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
          {/* Section Header (No badges above) */}
          <div className="space-y-2">
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink tracking-tight">
              The Token Diet Difference
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted font-mono leading-relaxed">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </div>

          {/* 3 Value Pillars */}
          <div className="space-y-5">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-bold text-saffron mt-1 shrink-0">
                  0{idx + 1}
                </span>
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

          {/* Clean 3-API Comparison Stats Bar */}
          <div className="p-3.5 sm:p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/70 backdrop-blur-sm grid grid-cols-3 gap-2 text-center font-mono">
            <div className="space-y-0.5">
              <span className="text-[10px] text-achromatic-muted uppercase block tracking-wider">
                Stripe API
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                367k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-0.5 border-x border-black/[0.06] dark:border-white/[0.06]">
              <span className="text-[10px] text-achromatic-muted uppercase tracking-wider block">
                GitHub v3
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                507k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.9%
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] text-achromatic-muted uppercase tracking-wider block">
                Slack Web
              </span>
              <div className="text-xs sm:text-sm font-bold text-achromatic-ink">
                104k <span className="text-achromatic-muted font-normal">→</span>{' '}
                <span className="text-saffron">380</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                -99.6%
              </span>
            </div>
          </div>

          {/* Pill Action Button */}
          <div>
            <Link
              href="/store"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm"
            >
              <span>Explore 1,028+ Production Schemas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Visual Multi-Splicing Loom Card with Noisy Duo-Tone Gradient */}
        <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl border border-black/[0.08] dark:border-white/[0.08] overflow-hidden min-h-[380px] sm:min-h-[440px] flex items-center justify-center shadow-sm">
          <NoisyDuoToneBg
            variant="indigo-sky"
            className="w-full h-full flex items-center justify-center p-6 sm:p-8"
            idSuffix="loom-card"
          >
            {/* Background Kolam Arch Backdrop */}
            <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 pointer-events-none z-0">
              <KolamArchBackdrop className="w-full h-full text-white/40 dark:text-sky-300/10" />
            </div>

            {/* Pure Architectural CoWork Loom SVG */}
            <div className="relative z-10 w-full max-w-[420px] drop-shadow-md text-achromatic-ink flex items-center justify-center">
              <SpliceCoworkLoomSvg className="w-full h-auto" />
            </div>
          </NoisyDuoToneBg>
        </div>
      </div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
