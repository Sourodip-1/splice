'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, FileCode2, Terminal } from 'lucide-react';

const PRIMITIVES = [
  {
    index: '01',
    label: 'DISCOVERY',
    title: 'search()',
    metric: '~95 tokens',
    icon: Search,
    description:
      'Filter hundreds of OpenAPI endpoints or braided MCP tools inside the sandbox with a JavaScript predicate — zero prompt bloat.',
    snippet: `search("e => e.tags.includes('charges')")`,
    href: '/store',
    cta: 'Explore discovery',
  },
  {
    index: '02',
    label: 'SCHEMA',
    title: 'describe()',
    metric: '~140 tokens',
    icon: FileCode2,
    description:
      'Hydrate exact TypeScript signatures, parameter types, and input schemas just in time for the specific operation your agent needs.',
    snippet: `describe("stripe.charges.list")`,
    href: '/store',
    cta: 'Inspect schemas',
  },
  {
    index: '03',
    label: 'RUNTIME',
    title: 'execute()',
    metric: '~145 tokens',
    icon: Terminal,
    description:
      'Run multi-step loops, filtering, and cross-API calls in a single LLM turn over stdio, Streamable HTTP, or an isolated QuickJS runtime.',
    snippet: `execute("return await client.stripe.list()")`,
    href: '/docs#code-mode',
    cta: 'Read runtime docs',
  },
];

export default function ProtocolThreeToolsSection() {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
            Protocol Architecture
          </p>
          <h2 className="mt-1.5 font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-achromatic-ink">
            The 3-tool Code Mode runtime
          </h2>
          <p className="mt-2 text-sm sm:text-base text-achromatic-muted">
            Splice replaces 500+ bloated endpoint schemas with three fixed, sandboxed primitives totaling under 380 tokens.
          </p>
        </div>

        <Link
          href="/docs"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-achromatic-ink hover:text-saffron transition-colors shrink-0"
        >
          <span>View specification</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 rounded-xl border border-achromatic-border bg-achromatic-surface divide-y md:divide-y-0 md:divide-x divide-achromatic-border overflow-hidden">
        {PRIMITIVES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.index} className="flex flex-col justify-between p-6 sm:p-7 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-achromatic-muted">
                    {item.index} / {item.label}
                  </span>
                  <span className="rounded-md border border-achromatic-border bg-achromatic-elevated px-2 py-0.5 font-mono text-[10px] font-medium text-achromatic-ink">
                    {item.metric}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-achromatic-border bg-achromatic-elevated text-achromatic-ink">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-mono text-lg font-semibold tracking-tight text-achromatic-ink">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[13px] leading-relaxed text-achromatic-muted">
                  {item.description}
                </p>

                <div className="rounded-lg border border-achromatic-border bg-achromatic-bg px-3 py-2.5 font-mono text-[11px] text-achromatic-ink overflow-x-auto">
                  <code className="whitespace-nowrap">{item.snippet}</code>
                </div>
              </div>

              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-xs font-medium text-achromatic-ink hover:text-saffron transition-colors"
              >
                <span>{item.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
