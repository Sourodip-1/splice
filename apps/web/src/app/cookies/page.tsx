'use client';

import React from 'react';
import Link from 'next/link';
import { Cookie, ArrowLeft } from 'lucide-react';

export default function CookiesPage() {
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
            <Cookie className="w-3.5 h-3.5" />
            <span>Policy</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            Cookie Policy
          </h1>
          <p className="font-mono text-xs text-achromatic-muted">
            Last Updated: November 2026 • Splice Web Architecture
          </p>
        </div>

        <div className="py-8 space-y-8 font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              1. What Are Cookies?
            </h2>
            <p className="text-achromatic-muted">
              Cookies and local browser storage are small text files placed on your device to keep you signed in, remember your sidebar collapse state, and persist your theme and regional preferences.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              2. Cookies We Use
            </h2>
            <div className="space-y-3 font-mono text-xs">
              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface">
                <strong className="text-achromatic-ink block">splice_session (Essential)</strong>
                <span className="text-achromatic-muted">Maintains your authenticated developer session with Neon Postgres.</span>
              </div>
              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface">
                <strong className="text-achromatic-ink block">splice_locale (Functional)</strong>
                <span className="text-achromatic-muted">Stores your selected region and language preference.</span>
              </div>
              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface">
                <strong className="text-achromatic-ink block">splice_theme (Functional)</strong>
                <span className="text-achromatic-muted">Remembers light or dark theme mode.</span>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-base font-bold text-achromatic-ink">
              3. Managing Cookies
            </h2>
            <p className="text-achromatic-muted">
              You can control and clear cookies in your browser settings at any time. Disabling essential session cookies will prevent signing into your dashboard.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

