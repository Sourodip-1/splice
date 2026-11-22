'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LotusButton } from '@/components/CraftButtons';
import { rubberySpring } from '@/lib/animate-ui';

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Main Navigation */}
      <header className="sticky top-0 z-40 bg-achromatic-bg/95 backdrop-blur-sm border-b border-achromatic-border/40">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 py-4.5 sm:py-5">
          {/* Brand Logo with Divider - Increased scale for confident prominence */}
          <Link href="/" className="flex items-center gap-3.5 text-achromatic-ink shrink-0 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: [-1, 1, 0], transition: rubberySpring }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3.5"
            >
              <SpliceFullLogo className="h-10 sm:h-11 w-auto text-current" />
              <div className="h-7 sm:h-8 w-[1px] bg-achromatic-border ml-1 hidden sm:block" />
            </motion.div>
          </Link>

          {/* Centered Navigation Links - Exactly at 50% dead-center of header */}
          <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-9 lg:gap-10 text-[15px] sm:text-base font-sans font-medium text-achromatic-muted">
            <motion.div whileHover={{ y: -2, scale: 1.05, transition: rubberySpring }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/store"
                className={`transition-colors hover:text-achromatic-ink ${pathname === '/store' ? 'text-achromatic-ink font-bold' : ''}`}
              >
                MCP Store
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2, scale: 1.05, transition: rubberySpring }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/#calculator"
                className="transition-colors hover:text-achromatic-ink"
              >
                Calculator
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2, scale: 1.05, transition: rubberySpring }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/playground"
                className={`transition-colors hover:text-achromatic-ink ${pathname === '/playground' ? 'text-saffron font-bold' : ''}`}
              >
                Playground
              </Link>
            </motion.div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3.5 shrink-0">
            {/* Circular Theme Toggle */}
            <motion.div whileHover={{ scale: 1.1, rotate: 15, transition: rubberySpring }} whileTap={{ scale: 0.9 }}>
              <ThemeToggle className="w-9 h-9" />
            </motion.div>

            {/* Lotus Bloom Fill Signup Button */}
            <motion.div whileHover={{ scale: 1.04, y: -1, transition: rubberySpring }} whileTap={{ scale: 0.95 }}>
              <LotusButton href="/signup">
                Signup
              </LotusButton>
            </motion.div>
          </div>
        </div>
      </header>
    </>
  );
}
