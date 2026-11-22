'use client';

import React from 'react';
import Link from 'next/link';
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
        Aligned 2-Column Showcase (Exact layout from user mockup):
        - Left: Headline, Subtitle, Numbered Pillars (01, 02, 03), Comparison Stats Box, and Inverted Pill CTA
        - Right: Framed Outer Rounded Container housing the Noisy Duotone Loom Graphic
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-7 sm:space-y-8">
          {/* Header */}
          <div className="space-y-2.5">
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink tracking-tight">
              The Token Diet Difference
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted font-mono leading-relaxed">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </div>

          {/* 3 Numbered Value Pillars */}
          <div className="space-y-5 sm:space-y-6">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="space-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-saffron shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-base sm:text-lg text-achromatic-ink leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed font-sans pl-6 max-w-xl">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Clean 3-API Comparison Stats Container (Framed box matching mockup) */}
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/30 p-4 sm:p-5 grid grid-cols-3 gap-2 text-center font-mono max-w-xl">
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
          </div>

          {/* Solid White/Ink Pill Action Button (Matches mockup exactly) */}
          <div className="pt-1">
            <Link
              href="/store"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm"
            >
              <span>Explore 1,028+ Production Schemas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Outer Rounded Frame enclosing the Noisy Duotone Loom Viewport */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="w-full rounded-[30px] sm:rounded-[36px] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-9 bg-black/[0.02] dark:bg-[#0c0c0e]/60 backdrop-blur-sm flex items-center justify-center shadow-sm">
            {/* Inner Viewport Card with Noisy Duo-Tone Gradient */}
            <div className="w-full rounded-2xl overflow-hidden aspect-[16/10] relative shadow-xl flex items-center justify-center">
              <NoisyDuoToneBg
                variant="indigo-sky"
                className="w-full h-full flex items-center justify-center p-4 sm:p-6"
                idSuffix="loom-mockup"
              >
                {/* Background Kolam Arch Backdrop */}
                <div className="absolute inset-x-0 bottom-0 h-32 sm:h-40 pointer-events-none z-0">
                  <KolamArchBackdrop className="w-full h-full text-white/35 dark:text-sky-200/10" />
                </div>

                {/* Centered Multi-Splicing Loom SVG */}
                <div className="relative z-10 w-full max-w-[380px] sm:max-w-[420px] drop-shadow-md flex items-center justify-center text-achromatic-ink">
                  <SpliceCoworkLoomSvg className="w-full h-auto" />
                </div>
              </NoisyDuoToneBg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
