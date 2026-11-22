'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Main Navigation */}
      <header className="sticky top-0 z-40 bg-achromatic-bg/95 backdrop-blur-sm">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 py-4.5 sm:py-5">
          {/* Brand Logo with Divider - Increased scale for confident prominence */}
          <Link href="/" className="flex items-center gap-3.5 transition hover:opacity-85 text-achromatic-ink shrink-0">
            <SpliceFullLogo className="h-10 sm:h-11 w-auto text-current" />
            <div className="h-7 sm:h-8 w-[1px] bg-achromatic-border ml-1 hidden sm:block" />
          </Link>

          {/* Centered Navigation Links - Exactly at 50% dead-center of header */}
          <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-9 lg:gap-10 text-[15px] sm:text-base font-sans font-medium text-achromatic-muted">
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
              href="/playground"
              className={`transition hover:text-achromatic-ink ${
                pathname === '/playground' ? 'text-saffron font-bold' : ''
              }`}
            >
              Playground
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3.5 shrink-0">
            {/* Circular Theme Toggle */}
            <ThemeToggle className="w-9 h-9" />

            {/* Explore Pill Button */}
            <Link
              href="/store"
              className="rounded-full bg-black dark:bg-white text-white dark:text-black text-xs sm:text-sm font-semibold px-6 py-2.5 transition hover:opacity-90 flex items-center gap-2"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
