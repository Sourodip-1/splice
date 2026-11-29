'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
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
            <Lock className="w-3.5 h-3.5" />
            <span>Privacy &amp; Security</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-achromatic-muted">
            Last Updated: November 2026 • Zero Secret Exposure Architecture
          </p>
        </div>

        <div className="py-8 space-y-8 font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed">
          <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
            <div>
              <strong className="font-mono text-xs text-achromatic-ink block mb-1">
                Zero Cloud Egress for Tool Execution
              </strong>
              <p className="text-achromatic-muted">
                Splice never proxies your private tool calls or intercepts your runtime payloads. All Code Mode executions occur locally inside your editor&apos;s WebAssembly QuickJS isolate.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              1. Information We Collect
            </h2>
            <p className="text-achromatic-muted">
              We collect minimal information necessary to provide the authenticated workspace and public catalog:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-achromatic-muted font-mono text-xs">
              <li>Account Information: Name, email address, avatar, username, and authentication provider identifiers.</li>
              <li>Public Submissions: MCP server manifests, tool definitions, descriptions, and bundle scripts.</li>
              <li>Community Activity: Ratings, written reviews, bookmarked items, and audit logs.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              2. Information We NEVER Collect
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-achromatic-muted font-mono text-xs">
              <li>Your third-party API keys, bearer tokens, and credentials.</li>
              <li>Your private database credentials or connection strings.</li>
              <li>Your LLM prompts and conversational context.</li>
              <li>Intermediate execution data between your braided MCP tools.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              3. Data Retention &amp; Deletion
            </h2>
            <p className="text-achromatic-muted">
              You maintain full ownership of your submitted MCPs and Bundles. You can delete your listings or remove reviews at any time from your Developer Dashboard.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

