'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
            <Shield className="w-3.5 h-3.5" />
            <span>Legal Documentation</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            Terms of Service
          </h1>
          <p className="font-mono text-xs text-achromatic-muted">
            Last Updated: November 2026 • Splice Protocol by Postpipe, Inc.
          </p>
        </div>

        <div className="py-8 space-y-8 font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              1. Acceptance of Terms
            </h2>
            <p className="text-achromatic-muted">
              By accessing, browsing, installing the Splice CLI, or publishing specifications on the Splice CoWork Marketplace, you agree to be bound by these Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              2. Ecosystem Purpose &amp; Code Mode Execution
            </h2>
            <p className="text-achromatic-muted">
              Splice provides an optimization layer and public catalog for the Model Context Protocol (MCP). Splice compiles multi-tool specifications into sub-1.5k token Code Mode isolates. You understand that tool execution occurs on your local machine or designated runtime environment via QuickJS sandboxing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              3. Marketplace Publisher Responsibilities &amp; Zero Secrets
            </h2>
            <p className="text-achromatic-muted">
              When publishing MCP servers or Splice Bundles:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-achromatic-muted font-mono text-xs">
              <li>You warrant that you have the right to publish the tool definitions and schemas.</li>
              <li>You MUST NOT submit, upload, or expose any runtime secrets, passwords, private API keys, or credentials.</li>
              <li>You agree not to publish malicious code, backdoors, phishing links, or unauthorized tracking mechanisms.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              4. Community Ratings, Reviews, and Forking
            </h2>
            <p className="text-achromatic-muted">
              Splice allows community developers to review and fork eligible public bundles. When you publish a bundle as public, you grant community users a non-exclusive license to fork, inspect, and execute your bundle structure with attribution.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              5. Disclaimer of Warranties
            </h2>
            <p className="text-achromatic-muted">
              The service and community listings are provided &ldquo;AS IS&rdquo; without warranties of any kind. Splice is not liable for runtime behavior or third-party API availability of external MCP servers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

