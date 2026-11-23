'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { smoothSpring } from '@/lib/animate-ui';
import {
  RoyalIndigoCard,
  MarigoldRoseCard,
  SaffronTerracottaCard,
} from '@/components/svg/ProtocolRuntimeCards';

export { RoyalIndigoCard, MarigoldRoseCard, SaffronTerracottaCard };

export default function ProtocolThreeToolsSection() {
  return (
    <div className="w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={smoothSpring}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
          Protocol Architecture
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink mt-2 tracking-tight">
          The 3-Tool Code Mode Runtime
        </h2>
        <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
          How Splice replaces 500+ bloated OpenAPI endpoint tools with 3 sandboxed primitives.
        </p>
      </motion.div>

      {/* 3 Grainy SVG Studio Feature Cards with Staggered Motion & Ambient Glow Spread */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
        {/* Card 1: RoyalIndigoCard — search() In-Sandbox Filter */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.05 }}
          whileHover={{ y: -6 }}
          className="group relative isolate rounded-2xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800/90 dark:bg-zinc-950 transition-all duration-300 shadow-[0_20px_64px_-12px_rgba(123,136,232,0.38)] dark:shadow-[0_20px_64px_-12px_rgba(123,136,232,0.24)] hover:shadow-[0_28px_80px_-10px_rgba(123,136,232,0.6)] hover:border-[#7B88E8]/50 dark:hover:border-[#7B88E8]/40"
        >
          {/* Ambient Soft Glow Spread */}
          <div
            className="pointer-events-none absolute -inset-3 sm:-inset-4 -z-10 rounded-3xl blur-2xl sm:blur-3xl opacity-50 dark:opacity-35 group-hover:opacity-85 group-hover:blur-[36px] transition-all duration-500"
            style={{
              background:
                'radial-gradient(ellipse at 50% 28%, rgba(123,136,232,0.65) 0%, rgba(158,168,245,0.32) 48%, rgba(123,136,232,0) 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl isolate aspect-[16/6.5]">
            <RoyalIndigoCard className="w-full h-full block transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              01 · DISCOVERY
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              search() — In-Sandbox Filter
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Dynamically discover and filter OpenAPI endpoints inside the QuickJS isolate without system prompt bloat.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Explore Discovery</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>

        {/* Card 2: MarigoldRoseCard — describe() Just-In-Time Hydration */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.14 }}
          whileHover={{ y: -6 }}
          className="group relative isolate rounded-2xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800/90 dark:bg-zinc-950 transition-all duration-300 shadow-[0_20px_64px_-12px_rgba(236,122,145,0.38)] dark:shadow-[0_20px_64px_-12px_rgba(236,122,145,0.24)] hover:shadow-[0_28px_80px_-10px_rgba(236,122,145,0.6)] hover:border-[#EC7A91]/50 dark:hover:border-[#EC7A91]/40"
        >
          {/* Ambient Soft Glow Spread */}
          <div
            className="pointer-events-none absolute -inset-3 sm:-inset-4 -z-10 rounded-3xl blur-2xl sm:blur-3xl opacity-50 dark:opacity-35 group-hover:opacity-85 group-hover:blur-[36px] transition-all duration-500"
            style={{
              background:
                'radial-gradient(ellipse at 50% 28%, rgba(236,122,145,0.65) 0%, rgba(246,185,122,0.32) 48%, rgba(236,122,145,0) 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl isolate aspect-[16/6.5]">
            <MarigoldRoseCard className="w-full h-full block transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              02 · SCHEMA
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              describe() — Just-In-Time Hydration
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Fetches exact parameter types, payload schemas, and authentication scopes on-demand for target operations.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Inspect Schemas</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>

        {/* Card 3: SaffronTerracottaCard — execute() Isolated Code Mode */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.22 }}
          whileHover={{ y: -6 }}
          className="group relative isolate rounded-2xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800/90 dark:bg-zinc-950 transition-all duration-300 shadow-[0_20px_64px_-12px_rgba(236,142,66,0.38)] dark:shadow-[0_20px_64px_-12px_rgba(236,142,66,0.24)] hover:shadow-[0_28px_80px_-10px_rgba(236,142,66,0.6)] hover:border-[#EC8E42]/50 dark:hover:border-[#EC8E42]/40"
        >
          {/* Ambient Soft Glow Spread */}
          <div
            className="pointer-events-none absolute -inset-3 sm:-inset-4 -z-10 rounded-3xl blur-2xl sm:blur-3xl opacity-50 dark:opacity-35 group-hover:opacity-85 group-hover:blur-[36px] transition-all duration-500"
            style={{
              background:
                'radial-gradient(ellipse at 50% 28%, rgba(236,142,66,0.65) 0%, rgba(224,107,56,0.32) 48%, rgba(236,142,66,0) 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl isolate aspect-[16/6.5]">
            <SaffronTerracottaCard className="w-full h-full block transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              03 · RUNTIME
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              execute() — Isolated Code Mode
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Runs multi-step API loops, mappings, and transformations in a single LLM turn inside isolated WebAssembly.
            </p>
            <Link
              href="/playground"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Run QuickJS</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
