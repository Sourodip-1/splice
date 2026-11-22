'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { rubberySpring } from '@/lib/animate-ui';

interface SpliceItem {
  name: string;
  title: string;
  category: string;
  reduction: string;
}

const ROW_1: SpliceItem[] = [
  { name: 'stripe', title: 'Stripe Payments', category: 'Billing', reduction: '99.4%' },
  { name: 'github', title: 'GitHub v3 REST', category: 'DevOps', reduction: '99.5%' },
  { name: 'cloudflare', title: 'Cloudflare Network', category: 'Cloud', reduction: '99.1%' },
  { name: 'linear', title: 'Linear Issues', category: 'DevTools', reduction: '98.5%' },
  { name: 'supabase', title: 'Supabase Data API', category: 'Database', reduction: '98.2%' },
  { name: 'posthog', title: 'PostHog Analytics', category: 'Product', reduction: '98.7%' },
  { name: 'neon', title: 'Neon Serverless', category: 'Database', reduction: '97.9%' },
  { name: 'twilio', title: 'Twilio Voice & SMS', category: 'Comms', reduction: '99.2%' },
];

const ROW_2: SpliceItem[] = [
  { name: 'slack', title: 'Slack Web API', category: 'Comms', reduction: '98.8%' },
  { name: 'resend', title: 'Resend Transactional', category: 'Comms', reduction: '95.9%' },
  { name: 'notion', title: 'Notion Workspaces', category: 'Productivity', reduction: '98.4%' },
  { name: 'shopify', title: 'Shopify Admin', category: 'Commerce', reduction: '99.2%' },
  { name: 'anthropic', title: 'Anthropic Claude', category: 'AI', reduction: '96.9%' },
  { name: 'openai', title: 'OpenAI API', category: 'AI', reduction: '98.6%' },
  { name: 'sentry', title: 'Sentry Tracing', category: 'DevOps', reduction: '98.7%' },
  { name: 'docker', title: 'Docker Engine', category: 'Cloud', reduction: '98.8%' },
];

export function FeaturedSplicesSection() {
  return (
    <section id="featured-catalog" className="relative w-full py-12 sm:py-16 overflow-hidden">
      {/* Smooth GPU Marquee Keyframes */}
      <style>{`
        @keyframes spliceMarqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes spliceMarqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-splice-left {
          display: flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
          animation: spliceMarqueeLeft 40s linear infinite;
        }
        .animate-splice-right {
          display: flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
          animation: spliceMarqueeRight 46s linear infinite;
        }
        .animate-splice-left:hover,
        .animate-splice-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Clean, Non-Overwhelming Editorial Header */}
      <div className="mx-auto max-w-7xl px-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
                Featured Catalog · 1,028+ Production Servers
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-achromatic-ink tracking-tight">
              Pre-Compiled Thin Splices
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted mt-1.5 font-mono">
              Ready-to-use Code Mode servers running in under 380 tokens.
            </p>
          </div>

          <motion.div whileHover={{ x: 2, transition: rubberySpring }}>
            <Link
              href="/store"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-saffron hover:underline shrink-0"
            >
              <span>Explore all 1,028+ in Store</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Calm, Dual-Row Infinite Marquee - Minimalist, Clutter-Free Badges */}
      <div className="relative w-full space-y-3 overflow-hidden">
        {/* Row 1: Leftward Ambient Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-left gap-3 sm:gap-4">
            {[...ROW_1, ...ROW_1].map((splice, idx) => (
              <Link
                key={`r1-${splice.name}-${idx}`}
                href={`/store?q=${splice.name}`}
                className="inline-flex items-center gap-3 px-3.5 py-2.5 border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/90 hover:border-saffron/70 dark:hover:border-saffron/70 transition-all select-none shrink-0 group"
              >
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  {getMcpIcon(splice.name, "w-4 h-4")}
                </div>
                <span className="font-sans font-medium text-xs sm:text-sm text-achromatic-ink group-hover:text-saffron transition-colors whitespace-nowrap">
                  {splice.title}
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/30 bg-saffron/10 text-saffron whitespace-nowrap">
                  {splice.reduction}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Ambient Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-right gap-3 sm:gap-4">
            {[...ROW_2, ...ROW_2].map((splice, idx) => (
              <Link
                key={`r2-${splice.name}-${idx}`}
                href={`/store?q=${splice.name}`}
                className="inline-flex items-center gap-3 px-3.5 py-2.5 border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface/90 hover:border-saffron/70 dark:hover:border-saffron/70 transition-all select-none shrink-0 group"
              >
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  {getMcpIcon(splice.name, "w-4 h-4")}
                </div>
                <span className="font-sans font-medium text-xs sm:text-sm text-achromatic-ink group-hover:text-saffron transition-colors whitespace-nowrap">
                  {splice.title}
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/30 bg-saffron/10 text-saffron whitespace-nowrap">
                  {splice.reduction}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
