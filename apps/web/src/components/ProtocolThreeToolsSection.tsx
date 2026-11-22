'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  SearchGlobeEmblem,
  LotusBlossomEmblem,
  ShieldIsolateEmblem,
  GrainNoiseOverlay,
} from '@/components/svg/ArtisanalEmblems';
import { rubberySpring } from '@/lib/animate-ui';

interface FeatureRow {
  label: string;
  detail?: string;
  isMetric?: boolean;
}

interface ToolCard {
  step: string;
  name: string;
  title: string;
  description: string;
  bannerGradient: string;
  emblem: React.ReactNode;
  accentColor: string;
  rows: FeatureRow[];
}

const TOOL_CARDS: ToolCard[] = [
  {
    step: '01',
    name: 'search()',
    title: 'In-Sandbox Discovery',
    description:
      'Dynamically discover and filter OpenAPI operations inside the QuickJS isolate without bloating the system prompt.',
    bannerGradient:
      'from-[#E4DCFC] via-[#D5C7F7] to-[#C4B2F3] dark:from-[#231A3D] dark:via-[#1B1431] dark:to-[#130E24]',
    emblem: <SearchGlobeEmblem className="w-16 h-16 text-white drop-shadow-md" />,
    accentColor: '#8A76FF',
    rows: [
      { label: 'Predicate-based discovery', detail: '→' },
      { label: 'Zero schema prompt bloat', detail: '→' },
      { label: 'Full-text keyword match', detail: '→' },
      { label: 'Tag & path filtering', detail: '→' },
    ],
  },
  {
    step: '02',
    name: 'describe()',
    title: 'Just-In-Time Hydration',
    description:
      'Fetches exact parameter types, payload schemas, and authentication scopes on-demand for target operations.',
    bannerGradient:
      'from-[#FFE2D1] via-[#FFD0B8] to-[#FFAB85] dark:from-[#3D1A0D] dark:via-[#2F1408] dark:to-[#1F0A02]',
    emblem: <LotusBlossomEmblem className="w-16 h-16 text-white drop-shadow-md" />,
    accentColor: '#E85D2A',
    rows: [
      { label: 'Exact payload schemas', detail: '→' },
      { label: 'Authentication scopes', detail: '→' },
      { label: 'Typed response shapes', detail: '→' },
      { label: 'Zero redundant fields', detail: '→' },
    ],
  },
  {
    step: '03',
    name: 'execute()',
    title: 'Air-Gapped QuickJS Execution',
    description:
      'Runs multi-step API loops, mappings, and data filtering in a single LLM turn inside isolated WebAssembly.',
    bannerGradient:
      'from-[#D9F6E7] via-[#C5EEDB] to-[#A0E3C5] dark:from-[#0E3524] dark:via-[#0A261A] dark:to-[#05170F]',
    emblem: <ShieldIsolateEmblem className="w-16 h-16 text-white drop-shadow-md" />,
    accentColor: '#2EB67D',
    rows: [
      { label: 'isolate latency', detail: '< 14ms', isMetric: true },
      { label: 'context footprint', detail: '380 tokens', isMetric: true },
      { label: 'execution model', detail: '1-turn loops', isMetric: true },
      { label: 'security boundary', detail: 'air-gapped QuickJS', isMetric: true },
    ],
  },
];

export default function ProtocolThreeToolsSection() {
  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
          Protocol Architecture
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink mt-2 tracking-tight">
          The 3-Tool Code Mode Runtime
        </h2>
        <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
          How Splice replaces 500+ bloated OpenAPI endpoint tools with 3 sandboxed primitives.
        </p>
      </div>

      {/* 3 Artisanal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {TOOL_CARDS.map((card) => (
          <motion.div
            key={card.step}
            whileHover={{ y: -3, transition: rubberySpring }}
            className="flex flex-col justify-between border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/80 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-black/20 dark:hover:border-white/20 hover:shadow-lg"
          >
            {/* Top Artisanal Grain Gradient Banner with Emblem */}
            <div>
              <div
                className={`relative w-full aspect-[16/9] rounded-xl overflow-hidden flex items-center justify-center shadow-inner mb-6 bg-gradient-to-br ${card.bannerGradient}`}
              >
                <GrainNoiseOverlay opacity={0.24} />
                <div className="relative z-20 flex items-center justify-center">
                  {card.emblem}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-black/10 dark:border-white/10 text-achromatic-muted"
                  >
                    {card.step}
                  </span>
                  <span className="font-mono text-xs font-bold text-achromatic-ink">
                    {card.name}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-base sm:text-lg text-achromatic-ink leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs text-achromatic-muted leading-relaxed font-sans">
                  {card.description}
                </p>
              </div>
            </div>

            {/* Divided Feature / Metric Rows */}
            <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.06] space-y-2.5 font-mono text-xs">
              {card.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between text-achromatic-muted hover:text-achromatic-ink transition-colors py-0.5"
                >
                  <span className={row.isMetric ? 'text-[11px] text-achromatic-muted' : 'text-xs text-achromatic-ink/90'}>
                    {row.label}
                  </span>
                  <span
                    className={
                      row.isMetric
                        ? 'font-bold text-[11px] text-achromatic-ink'
                        : 'text-achromatic-muted text-xs group-hover:translate-x-0.5 transition-transform'
                    }
                  >
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
