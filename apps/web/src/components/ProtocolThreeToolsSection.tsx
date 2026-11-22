'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  SearchGlobeEmblem,
  LotusBlossomEmblem,
  ShieldIsolateEmblem,
} from '@/components/svg/ArtisanalEmblems';
import { NoisyDuoToneBg, DuoToneVariant } from '@/components/svg/NoisyDuoToneBg';
import { rubberySpring } from '@/lib/animate-ui';

interface ToolCard {
  step: string;
  fnName: string;
  title: string;
  description: string;
  duoTone: DuoToneVariant;
  emblem: React.ReactNode;
  accentHex: string;
  hoverBorder: string;
  features?: string[];
  metrics?: { label: string; value: string }[];
}

const TOOL_CARDS: ToolCard[] = [
  {
    step: '01',
    fnName: 'search(predicate)',
    title: 'In-Sandbox Discovery',
    description:
      'Dynamically discover and filter OpenAPI endpoints inside the QuickJS isolate without bloating the system prompt.',
    duoTone: 'violet-cyan',
    emblem: <SearchGlobeEmblem className="w-14 h-14 text-white drop-shadow-md" />,
    accentHex: '#8B5CF6',
    hoverBorder: 'hover:border-violet-500/40 dark:hover:border-violet-400/30',
    features: [
      'Predicate-based discovery',
      'Zero schema prompt bloat',
      'Full-text keyword match',
      'Tag & path filtering',
    ],
  },
  {
    step: '02',
    fnName: 'describe(endpointId)',
    title: 'Just-In-Time Hydration',
    description:
      'Fetches exact parameter types, payload schemas, and authentication scopes on-demand for target operations.',
    duoTone: 'terracotta-amber',
    emblem: <LotusBlossomEmblem className="w-14 h-14 text-white drop-shadow-md" />,
    accentHex: '#E85D2A',
    hoverBorder: 'hover:border-orange-500/40 dark:hover:border-orange-400/30',
    features: [
      'Exact payload schemas',
      'Authentication scopes',
      'Typed response shapes',
      'Zero redundant fields',
    ],
  },
  {
    step: '03',
    fnName: 'execute(code)',
    title: 'Air-Gapped QuickJS Execution',
    description:
      'Runs multi-step API loops, mappings, and transformations in a single LLM turn inside isolated WebAssembly.',
    duoTone: 'emerald-teal',
    emblem: <ShieldIsolateEmblem className="w-14 h-14 text-white drop-shadow-md" />,
    accentHex: '#10B981',
    hoverBorder: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/30',
    metrics: [
      { label: 'Isolate Latency', value: '< 14ms' },
      { label: 'Prompt Footprint', value: '380 tok' },
      { label: 'Execution Model', value: '1-turn loops' },
      { label: 'Security Boundary', value: 'Air-gapped WASM' },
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

      {/* 3 Redesigned Cards with Noisy Duo-Tone Gradient Backgrounds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {TOOL_CARDS.map((card, idx) => (
          <motion.div
            key={card.step}
            whileHover={{ y: -4, transition: rubberySpring }}
            className={`group relative flex flex-col justify-between border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/90 dark:bg-achromatic-surface/70 rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 ${card.hoverBorder} hover:shadow-xl`}
          >
            {/* Top Visual Hero with Genuine Noisy Duo-Tone Gradient Canvas */}
            <div className="relative w-full h-44 sm:h-48 overflow-hidden">
              <NoisyDuoToneBg
                variant={card.duoTone}
                idSuffix={`tool-${idx}`}
                className="w-full h-full flex items-center justify-center relative"
              >
                {/* Step Marker Floating in Glass Pill */}
                <div className="absolute top-3.5 left-4 z-20">
                  <span className="font-mono text-[10px] font-bold text-white/90 bg-black/25 dark:bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                    {card.step}
                  </span>
                </div>

                {/* Centered Glowing Emblem Container */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    {card.emblem}
                  </div>
                </div>
              </NoisyDuoToneBg>
            </div>

            {/* Card Body */}
            <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-6">
              {/* Function Signature & Title */}
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-achromatic-muted/90 tracking-wide">
                  {card.fnName}
                </div>
                <h3 className="font-sans font-bold text-lg sm:text-xl text-achromatic-ink leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed font-sans">
                  {card.description}
                </p>
              </div>

              {/* Divided Features or Metrics */}
              <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                {card.features && (
                  <ul className="space-y-2 font-mono text-xs">
                    {card.features.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-achromatic-muted group-hover:text-achromatic-ink transition-colors">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: card.accentHex }}
                        />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {card.metrics && (
                  <div className="grid grid-cols-2 gap-2 font-mono">
                    {card.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-2 rounded-lg bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.04]"
                      >
                        <span className="text-[10px] text-achromatic-muted block uppercase tracking-wider">
                          {metric.label}
                        </span>
                        <span className="text-xs font-bold text-achromatic-ink block truncate mt-0.5">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
