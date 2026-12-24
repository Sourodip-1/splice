'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';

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
    <section id="featured-catalog" className="relative w-full py-14 sm:py-16 overflow-hidden border-b border-achromatic-border">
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
          animation: spliceMarqueeLeft 44s linear infinite;
        }
        .animate-splice-right {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: spliceMarqueeRight 50s linear infinite;
        }
        .animate-splice-left:hover,
        .animate-splice-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
              Registry Catalog
            </p>
            <h2 className="mt-1.5 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-achromatic-ink">
              Pre-compiled Thin Splices
            </h2>
            <p className="mt-1 text-sm text-achromatic-muted">
              Ready-to-run Code Mode servers compressed under 380 tokens each.
            </p>
          </div>

          <Link
            href="/store"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-achromatic-ink hover:text-saffron transition-colors shrink-0"
          >
            <span>Browse all 1,028+ servers</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div
        className="relative w-full space-y-2.5 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="overflow-hidden py-0.5">
          <div className="animate-splice-left gap-2.5">
            {[...ROW_1, ...ROW_1].map((splice, idx) => (
              <Link
                key={`r1-${splice.name}-${idx}`}
                href={`/store?q=${splice.name}`}
                className="inline-flex items-center gap-2.5 rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 py-2 transition-colors hover:border-achromatic-ink/30 hover:bg-achromatic-elevated shrink-0"
              >
                <span className="w-4 h-4 flex items-center justify-center shrink-0">
                  {getMcpIcon(splice.name, 'w-4 h-4')}
                </span>
                <span className="font-sans text-[13px] font-medium text-achromatic-ink whitespace-nowrap">
                  {splice.title}
                </span>
                <span className="rounded bg-achromatic-elevated border border-achromatic-border px-1.5 py-0.5 font-mono text-[10px] font-medium text-achromatic-muted whitespace-nowrap">
                  -{splice.reduction}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="overflow-hidden py-0.5">
          <div className="animate-splice-right gap-2.5">
            {[...ROW_2, ...ROW_2].map((splice, idx) => (
              <Link
                key={`r2-${splice.name}-${idx}`}
                href={`/store?q=${splice.name}`}
                className="inline-flex items-center gap-2.5 rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 py-2 transition-colors hover:border-achromatic-ink/30 hover:bg-achromatic-elevated shrink-0"
              >
                <span className="w-4 h-4 flex items-center justify-center shrink-0">
                  {getMcpIcon(splice.name, 'w-4 h-4')}
                </span>
                <span className="font-sans text-[13px] font-medium text-achromatic-ink whitespace-nowrap">
                  {splice.title}
                </span>
                <span className="rounded bg-achromatic-elevated border border-achromatic-border px-1.5 py-0.5 font-mono text-[10px] font-medium text-achromatic-muted whitespace-nowrap">
                  -{splice.reduction}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
