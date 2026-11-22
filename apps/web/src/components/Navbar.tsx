'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JaliFullLogo } from '@/components/svg/JaliLogo';
import { RangoliStars } from '@/components/svg/IndianIcons';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Terminal, ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar - Seamlessly blended, no dividing border line */}
      <div className="bg-transparent py-2 px-4 text-center text-[11px] font-mono text-achromatic-muted flex items-center justify-center gap-3 transition-colors">
        <RangoliStars className="hidden sm:inline-flex text-saffron" />
        <span>
          Autonomous MCP Registry: <strong className="text-achromatic-ink">1,028+ Servers</strong> compiled & wrapped in{' '}
          <span className="text-saffron font-bold">380-token Code Mode</span>.
        </span>
        <RangoliStars className="hidden sm:inline-flex text-saffron transform scale-x-[-1]" />
      </div>

      {/* Sticky Main Navigation - Blended when at top (no bar seen), frosted hairline when scrolled */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-achromatic-border bg-achromatic-bg/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 transition hover:opacity-85 text-achromatic-ink">
            <JaliFullLogo />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-tight text-achromatic-muted">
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
              className="transition hover:text-achromatic-ink"
            >
              3-Tool Protocol
            </Link>
            <Link
              href="/playground"
              className={`inline-flex items-center gap-1.5 transition hover:text-achromatic-ink ${
                pathname === '/playground' ? 'text-saffron font-bold' : ''
              }`}
            >
              <Terminal className="h-3.5 w-3.5 text-saffron" />
              <span>Playground</span>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:inline-flex items-center gap-2 border border-achromatic-border bg-achromatic-surface/80 px-3 py-1 font-mono text-xs text-achromatic-muted">
              <span>CLI:</span>
              <code className="text-achromatic-ink">npx @postpipe/splice</code>
            </div>

            <ThemeToggle />

            <Link
              href="/store"
              className="px-3.5 py-1.5 bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition flex items-center gap-1"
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
