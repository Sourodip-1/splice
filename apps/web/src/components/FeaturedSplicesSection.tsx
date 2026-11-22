'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Terminal, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { rubberySpring } from '@/lib/animate-ui';

interface SpliceItem {
  name: string;
  title: string;
  category: string;
  endpoints: number;
  thinTokens: number;
  reduction: string;
}

const ROW_1: SpliceItem[] = [
  { name: 'stripe', title: 'Stripe Payments', category: 'Billing', endpoints: 612, thinTokens: 340, reduction: '99.4%' },
  { name: 'github', title: 'GitHub v3 REST', category: 'DevOps', endpoints: 845, thinTokens: 380, reduction: '99.5%' },
  { name: 'cloudflare', title: 'Cloudflare Network', category: 'Cloud', endpoints: 310, thinTokens: 320, reduction: '99.1%' },
  { name: 'linear', title: 'Linear Issues', category: 'DevTools', endpoints: 140, thinTokens: 290, reduction: '98.5%' },
  { name: 'supabase', title: 'Supabase Data API', category: 'Database', endpoints: 95, thinTokens: 260, reduction: '98.2%' },
  { name: 'posthog', title: 'PostHog Analytics', category: 'Product', endpoints: 185, thinTokens: 310, reduction: '98.7%' },
  { name: 'neon', title: 'Neon Serverless', category: 'Database', endpoints: 68, thinTokens: 240, reduction: '97.9%' },
  { name: 'twilio', title: 'Twilio Voice & SMS', category: 'Comms', endpoints: 320, thinTokens: 330, reduction: '99.2%' },
];

const ROW_2: SpliceItem[] = [
  { name: 'slack', title: 'Slack Web API', category: 'Comms', endpoints: 174, thinTokens: 310, reduction: '98.8%' },
  { name: 'resend', title: 'Resend Transactional', category: 'Comms', endpoints: 24, thinTokens: 190, reduction: '95.9%' },
  { name: 'notion', title: 'Notion Workspaces', category: 'Productivity', endpoints: 82, thinTokens: 280, reduction: '98.4%' },
  { name: 'shopify', title: 'Shopify Admin', category: 'Commerce', endpoints: 290, thinTokens: 350, reduction: '99.2%' },
  { name: 'anthropic', title: 'Anthropic Claude', category: 'AI', endpoints: 35, thinTokens: 220, reduction: '96.9%' },
  { name: 'openai', title: 'OpenAI API', category: 'AI', endpoints: 110, thinTokens: 290, reduction: '98.6%' },
  { name: 'sentry', title: 'Sentry Tracing', category: 'DevOps', endpoints: 155, thinTokens: 300, reduction: '98.7%' },
  { name: 'docker', title: 'Docker Engine', category: 'Cloud', endpoints: 160, thinTokens: 310, reduction: '98.8%' },
];

export function FeaturedSplicesSection() {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopyCommand = (name: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(`npx @postpipe/splice serve ${name} --safe-only`);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1800);
  };

  return (
    <section className="relative w-full py-12 sm:py-16 overflow-hidden">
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

      {/* Calm, Dual-Row Infinite Marquee with Native Hardware Mask Image */}
      <div
        className="relative w-full space-y-3"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >

        {/* Row 1: Leftward Ambient Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-left gap-3 sm:gap-4">
            {[...ROW_1, ...ROW_1].map((splice, idx) => {
              const isCopied = copiedName === splice.name;
              return (
                <Link
                  key={`r1-${splice.name}-${idx}`}
                  href={`/store?q=${splice.name}`}
                  className="w-[280px] sm:w-[310px] p-3 sm:p-3.5 border border-black/[0.07] dark:border-white/[0.07] bg-achromatic-surface hover:border-saffron/70 dark:hover:border-saffron/70 transition-all flex items-center justify-between gap-3 group select-none shrink-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-1.5 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated shrink-0">
                      {getMcpIcon(splice.name, "w-5 h-5")}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-sans font-bold text-sm text-achromatic-ink truncate group-hover:text-saffron transition-colors">
                        {splice.title}
                      </h4>
                      <span className="text-[11px] font-mono text-achromatic-muted block truncate">
                        {splice.endpoints} Endpoints · {splice.thinTokens} tok
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      title={`Copy npx @postpipe/splice serve ${splice.name}`}
                      onClick={(e) => handleCopyCommand(splice.name, e)}
                      className="p-1 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-muted hover:text-achromatic-ink transition"
                    >
                      {isCopied ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                      {splice.reduction}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Row 2: Rightward Ambient Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-right gap-3 sm:gap-4">
            {[...ROW_2, ...ROW_2].map((splice, idx) => {
              const isCopied = copiedName === splice.name;
              return (
                <Link
                  key={`r2-${splice.name}-${idx}`}
                  href={`/store?q=${splice.name}`}
                  className="w-[280px] sm:w-[310px] p-3 sm:p-3.5 border border-black/[0.07] dark:border-white/[0.07] bg-achromatic-surface hover:border-saffron/70 dark:hover:border-saffron/70 transition-all flex items-center justify-between gap-3 group select-none shrink-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-1.5 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated shrink-0">
                      {getMcpIcon(splice.name, "w-5 h-5")}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-sans font-bold text-sm text-achromatic-ink truncate group-hover:text-saffron transition-colors">
                        {splice.title}
                      </h4>
                      <span className="text-[11px] font-mono text-achromatic-muted block truncate">
                        {splice.endpoints} Endpoints · {splice.thinTokens} tok
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      title={`Copy npx @postpipe/splice serve ${splice.name}`}
                      onClick={(e) => handleCopyCommand(splice.name, e)}
                      className="p-1 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-muted hover:text-achromatic-ink transition"
                    >
                      {isCopied ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                      {splice.reduction}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Minimal Footer Strip */}
      <div className="mx-auto max-w-7xl px-6 mt-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-3 px-4 border border-black/[0.06] dark:border-white/[0.06] bg-achromatic-surface/40 text-xs font-mono">
          <div className="flex items-center gap-2 text-achromatic-muted">
            <Terminal className="w-3.5 h-3.5 text-saffron shrink-0" />
            <span>Serve any OpenAPI schema as a 3-tool Thin MCP:</span>
            <code className="text-achromatic-ink font-bold bg-achromatic-elevated px-1.5 py-0.5 border border-black/[0.06] dark:border-white/[0.06] hidden md:inline">
              npx @postpipe/splice serve ./openapi.json
            </code>
          </div>

          <Link
            href="/store"
            className="text-saffron hover:underline font-bold inline-flex items-center gap-1 text-[11px] shrink-0"
          >
            <span>View all 1,028+ server schemas</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
