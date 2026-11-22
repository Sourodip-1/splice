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
      <div className="border-b border-achromatic-border bg-achromatic-bg py-2 px-4 text-center text-xs font-sans text-achromatic-muted flex items-center justify-center gap-3">
        <span className="text-saffron font-bold text-xs tracking-widest select-none">★★★</span>
        <span>
          Autonomous MCP Registry: <strong className="text-achromatic-ink font-medium">1,028+ Servers</strong> compiled into{' '}
          <strong className="text-achromatic-ink font-medium">&lt;1,500 token</strong> Code Mode.{' '}
          <Link href="/store" className="hover:text-achromatic-ink text-achromatic-ink font-medium transition ml-1 inline-flex items-center gap-1 underline-offset-2 hover:underline">
            <span>Browse Store</span>
            <span>&rarr;</span>
          </Link>
        </span>
        <span className="text-saffron font-bold text-xs tracking-widest select-none">★★★</span>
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
