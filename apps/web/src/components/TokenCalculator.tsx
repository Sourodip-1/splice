'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { OrchidDuskArchCard } from '@/components/svg/OrchidDuskArchCard';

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
        Aligned 2-Column Showcase with Spacious Breathing Room:
        - Left: Headline, Subtitle, Numbered Pillars (01, 02, 03), Comparison Stats Box, and Inverted Pill CTA
        - Right: Framed Outer Rounded Container housing the OrchidDuskArchCard
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 sm:space-y-9">
          {/* Header */}
          <div className="space-y-3">
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-achromatic-ink tracking-tight">
              The Token Diet Difference
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted font-mono leading-relaxed max-w-xl">
              Comparing traditional raw JSON schema dumps vs. Splice 3-tool lean isolates.
            </p>
          </div>

          {/* 3 Numbered Value Pillars */}
          <div className="space-y-6 sm:space-y-7">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="space-y-1.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs sm:text-sm font-bold text-saffron shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-base sm:text-lg text-achromatic-ink leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed font-sans pl-7 max-w-xl">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Clean 3-API Comparison Stats Container (Framed box matching mockup) */}
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/40 p-4 sm:p-5 grid grid-cols-3 gap-3 text-center font-mono max-w-xl shadow-sm">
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
          <div className="pt-2">
            <Link
              href="/store"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-achromatic-ink text-achromatic-bg hover:opacity-90 font-sans font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm"
            >
              <span>Explore 1,028+ Production Schemas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Outer Rounded Frame enclosing OrchidDuskArchCard */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="w-full rounded-[32px] sm:rounded-[40px] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-9 bg-black/[0.02] dark:bg-[#0c0c0e]/60 backdrop-blur-sm flex items-center justify-center shadow-xl">
            {/* The OrchidDuskArchCard with Authentic Jharokha Arch, Mandala Crest & 50% Grain Filter */}
            <OrchidDuskArchCard className="w-full aspect-[4/3] rounded-[18px] sm:rounded-[20px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Retain named export alias for backward compatibility
export { TokenComparisonSection as TokenCalculator };
