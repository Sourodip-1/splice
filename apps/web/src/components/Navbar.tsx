'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { FontToggle } from '@/components/FontToggle';
import { Copy, Check, ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [copiedCli, setCopiedCli] = useState(false);

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx @postpipe/splice');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="relative border-b border-achromatic-border py-2 px-4 text-center text-xs font-sans text-achromatic-muted overflow-hidden">
        {/* GPU-composited layers — only transform+opacity animate, never background */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">

          {/* 1. Base background — always static */}
          <div className="absolute inset-0 bg-[#FAF9F6] dark:bg-[#0E0C0A]" />

          {/* 2. Left saffron beam — concentrated needle at leading (right) edge, slides inward */}
          <div className="banner-beam-l absolute top-0 bottom-0 left-0 w-[50%] overflow-hidden"
            style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,93,42,0) 55%, rgba(232,93,42,0.5) 80%, rgba(232,93,42,0.9) 94%, rgba(232,93,42,1) 100%)', willChange: 'transform, opacity' }} />

          {/* 3. Right saffron beam — mirrored */}
          <div className="banner-beam-r absolute top-0 bottom-0 right-0 w-[50%] overflow-hidden"
            style={{ background: 'linear-gradient(270deg, transparent 0%, rgba(232,93,42,0) 55%, rgba(232,93,42,0.5) 80%, rgba(232,93,42,0.9) 94%, rgba(232,93,42,1) 100%)', willChange: 'transform, opacity' }} />

          {/* 4. Bloom — radial spreads from centre after collision; already fades at edges */}
          <div className="banner-bloom absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 55% 300% at 50% 50%, rgba(232,93,42,0.52) 0%, rgba(232,93,42,0.28) 50%, rgba(232,93,42,0.06) 80%, transparent 100%)', transformOrigin: 'center', willChange: 'transform, opacity' }} />

          {/* 5. Film grain — prominent, blends over saffron to give grainy texture */}
          <div
            className="absolute inset-0 opacity-55 dark:opacity-40 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* 6. Edge fade-to-white masks — sit above animation, always fade both edges to page bg */}
          <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[#FAF9F6] dark:from-[#0E0C0A] to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[#FAF9F6] dark:from-[#0E0C0A] to-transparent" />
        </div>

        <div className="relative z-10 flex items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-wide bg-saffron/15 text-saffron border border-saffron/25 select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            REGISTRY
          </span>
          <span>
            Autonomous MCP Registry: <strong className="text-achromatic-ink font-semibold">1,028+ Servers</strong> compiled into{' '}
            <strong className="text-achromatic-ink font-semibold">&lt;1,500 token</strong> Code Mode.{' '}
            <Link
              href="/store"
              className="text-saffron hover:text-saffron-hover font-medium transition ml-1.5 inline-flex items-center gap-1 hover:underline underline-offset-2"
            >
              <span>Browse Store</span>
              <span className="font-mono">&rarr;</span>
            </Link>
          </span>
        </div>
      </div>

      {/* Main Navigation - Seamless without bottom border outline */}
      <header className="sticky top-0 z-40 bg-achromatic-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 py-3.5">
          {/* Brand Logo with Divider */}
          <Link href="/" className="flex items-center gap-3 transition hover:opacity-85 text-achromatic-ink">
            <SpliceFullLogo className="h-8 w-auto text-current" />
            <div className="h-6 w-[1px] bg-achromatic-border ml-1 hidden sm:block" />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-achromatic-muted">
            <Link
              href="/store"
              className={`transition hover:text-achromatic-ink ${pathname === '/store' ? 'text-achromatic-ink font-bold' : ''}`}
            >
              Registry
            </Link>
            <Link
              href="/#calculator"
              className="transition hover:text-achromatic-ink"
            >
              Calculator
            </Link>
            <Link
              href="/#protocol"
              className="inline-flex items-center gap-1 transition hover:text-achromatic-ink"
            >
              <span>3-Tool Protocol</span>
              <span className="text-saffron text-xs leading-none">✦</span>
            </Link>
            <Link
              href="/playground"
              className={`transition hover:text-achromatic-ink ${
                pathname === '/playground' ? 'text-saffron font-bold' : ''
              }`}
            >
              Playground
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* CLI Pill with Copy Button */}
            <button
              onClick={handleCopyCli}
              className="hidden lg:inline-flex items-center gap-2 rounded-full border border-achromatic-border bg-achromatic-surface px-4 py-1.5 font-mono text-xs text-achromatic-ink hover:border-achromatic-ink transition cursor-pointer"
              title="Copy CLI command"
            >
              <span>@postpipe/splice</span>
              {copiedCli ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-achromatic-muted" />
              )}
            </button>

            {/* Typography Design Switcher */}
            <FontToggle />

            {/* Circular Theme Toggle */}
            <ThemeToggle />

            {/* Explore Pill Button */}
            <Link
              href="/store"
              className="rounded-full bg-black dark:bg-white text-white dark:text-black text-xs font-semibold px-5 py-2 transition hover:opacity-90 flex items-center gap-1.5"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
