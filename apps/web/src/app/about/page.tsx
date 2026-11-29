'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Layers, Cpu, Compass, ArrowRight } from 'lucide-react';
import { SpliceMinimalMark } from '@/components/svg/JaliLogo';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>

        <div className="space-y-4 pb-8 border-b border-achromatic-border">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-saffron/30 bg-saffron/10 text-saffron text-xs font-mono">
            <SpliceMinimalMark className="w-3.5 h-3.5" />
            <span>About Splice</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            The MCP Optimization Ecosystem
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-2xl leading-relaxed">
            Standard Model Context Protocol servers flood LLM context windows with tens of thousands of tokens of raw JSON schemas. Splice solves this with ultra-lean Code Mode compilation and community discovery.
          </p>
        </div>

        <div className="py-8 space-y-10 font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed">
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
              The Token Window Problem
            </h2>
            <p className="text-achromatic-muted">
              As AI coding agents like Cursor, Claude Desktop, Google Antigravity, and VS Code integrate more external APIs, developers connect dozens of MCP servers. Loading Stripe, Docker, GitHub, and Slack servers simultaneously wastes over 80,000 tokens per prompt before you even type your request.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
              The Splice Solution: Code Mode &amp; Bundles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <Layers className="w-5 h-5 text-saffron" />
                <h3 className="font-mono text-xs font-bold text-achromatic-ink">98.9% Context Reduction</h3>
                <p className="text-achromatic-muted text-xs">
                  We compile full API schemas down into sub-1.5k token Code Mode meta-tools that execute multi-step pipelines inside an isolated QuickJS sandbox.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <Layers className="w-5 h-5 text-saffron" />
                <h3 className="font-mono text-xs font-bold text-achromatic-ink">Community Discovery &amp; CoWork</h3>
                <p className="text-achromatic-muted text-xs">
                  Browse, review, and fork thousands of verified MCP servers and multi-tool bundles curated across modern engineering disciplines.
                </p>
              </div>
            </div>
          </section>

          <div className="p-8 rounded-2xl border border-saffron/30 bg-gradient-to-br from-saffron/10 via-achromatic-surface to-achromatic-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-editorial text-2xl text-achromatic-ink font-normal">
                Ready to cut token bloat?
              </h3>
              <p className="text-xs text-achromatic-muted mt-1">
                Explore the public marketplace or launch your authenticated developer workspace.
              </p>
            </div>
            <Link
              href="/cowork"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition shrink-0"
            >
              <span>Explore CoWork</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

