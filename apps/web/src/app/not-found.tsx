'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass, LayoutDashboard, Terminal } from 'lucide-react';
import { SpliceMinimalMark } from '@/components/svg/JaliLogo';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] bg-achromatic-bg text-achromatic-ink flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl border border-achromatic-border bg-achromatic-surface flex items-center justify-center mx-auto shadow-sm">
          <SpliceMinimalMark className="w-8 h-8 text-saffron" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-saffron font-bold">
            404 Error • Node Not Found
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
            Page Not Found
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted leading-relaxed">
            The MCP specification, bundle, or workspace route you requested does not exist or has been relocated.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 font-mono text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          <Link
            href="/cowork"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-saffron bg-saffron text-white font-medium hover:bg-saffron/90 transition shadow-xs"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Explore CoWork</span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink transition"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
