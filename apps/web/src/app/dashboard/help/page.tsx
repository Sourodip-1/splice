'use client';

import React from 'react';
import Link from 'next/link';
import { HelpCircle, BookOpen, Terminal, Compass, MessageCircle, ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'What is a Splice Bundle?',
    a: 'A Splice Bundle weaves multiple standard MCP servers (e.g. GitHub + Docker + Slack) into one lightweight Code Mode tool. Instead of sending 80,000+ tokens of raw tool schemas into your LLM context window, Splice compiles them down to sub-1.5k tokens, executing complex multi-step pipelines inside an isolated QuickJS sandbox.',
  },
  {
    q: 'How do I use an MCP or Bundle in Cursor?',
    a: 'Navigate to any MCP or Bundle detail page, click "IDE Configuration", select "Cursor", and copy the generated JSON into your ~/.cursor/mcp.json file.',
  },
  {
    q: 'Are my private API keys or tokens uploaded to Splice?',
    a: 'No. The public marketplace only indexes tool definitions, schemas, and descriptions. Private credentials remain on your local machine and are injected strictly at runtime via environment variables.',
  },
  {
    q: 'Can I fork an existing bundle?',
    a: 'Yes! Public bundles can be forked with 1-click attribution. You can customize the bundled MCP strands, edit the QuickJS execution script, and republish your remix.',
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Help &amp; Documentation
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Guides, best practices, and answers to common questions about Splice and MCP optimization.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/documentation"
          className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40 transition group"
        >
          <BookOpen className="w-5 h-5 text-saffron mb-2" />
          <h3 className="font-mono text-xs font-bold text-achromatic-ink group-hover:text-saffron">
            Full Documentation
          </h3>
          <p className="font-sans text-[11px] text-achromatic-muted mt-1">
            Architecture, QuickJS sandbox, and CLI specs.
          </p>
        </Link>

        <Link
          href="/cowork"
          className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40 transition group"
        >
          <Compass className="w-5 h-5 text-saffron mb-2" />
          <h3 className="font-mono text-xs font-bold text-achromatic-ink group-hover:text-saffron">
            Marketplace Catalog
          </h3>
          <p className="font-sans text-[11px] text-achromatic-muted mt-1">
            Browse community MCPs and Bundles.
          </p>
        </Link>

        <a
          href="https://github.com/postpipe/splice"
          target="_blank"
          rel="noreferrer"
          className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40 transition group"
        >
          <Terminal className="w-5 h-5 text-saffron mb-2" />
          <h3 className="font-mono text-xs font-bold text-achromatic-ink group-hover:text-saffron">
            GitHub Repository
          </h3>
          <p className="font-sans text-[11px] text-achromatic-muted mt-1">
            Report issues, contribute, and view releases.
          </p>
        </a>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          Frequently Asked Questions
        </h3>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2"
            >
              <h4 className="font-mono text-xs font-bold text-achromatic-ink">
                {faq.q}
              </h4>
              <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

