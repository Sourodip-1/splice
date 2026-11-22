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
        {/* GPU-only animation: only transform + opacity — no background repaints */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
          {/* Static base */}
          <div className="absolute inset-0 bg-[#FAF9F6] dark:bg-[#0E0C0A]" />

          {/* Left beam: fixed gradient, slides via translateX only */}
          <div className="banner-beam-l absolute top-0 bottom-0 left-0 w-[50%]"
            style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,93,42,0.0) 50%, rgba(232,93,42,0.75) 88%, rgba(232,93,42,0.95) 100%)', willChange: 'transform, opacity' }} />

          {/* Right beam: fixed gradient, slides via translateX only */}
          <div className="banner-beam-r absolute top-0 bottom-0 right-0 w-[50%]"
            style={{ background: 'linear-gradient(270deg, transparent 0%, rgba(232,93,42,0.0) 50%, rgba(232,93,42,0.75) 88%, rgba(232,93,42,0.95) 100%)', willChange: 'transform, opacity' }} />

          {/* Bloom: radial gradient, scaleX 0→1 from centre */}
          <div className="banner-bloom absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 100% 300% at 50% 50%, rgba(232,93,42,0.5) 0%, rgba(232,93,42,0.25) 55%, transparent 100%)', transformOrigin: 'center', willChange: 'transform, opacity' }} />

          {/* Noise grain — static */}
          <div
            className="absolute inset-0 opacity-30 dark:opacity-20 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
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
