'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LotusButton } from '@/components/CraftButtons';
import { rubberySpring, smoothSpring } from '@/lib/animate-ui';
import { useAuth } from '@/context/AuthContext';
import { LogOut } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Solid, 100% opaque background to completely eliminate all scroll flicker
  const headerAppearanceClass = isScrolled
    ? 'border-black/[0.08] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-[#000000] shadow-xs'
    : 'border-transparent bg-[#FAF9F6] dark:bg-[#000000]';

  return (
    <>
      {/* Fixed Navigation Bar - Isolated GPU compositing layer (z-40) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transform-gpu will-change-[background-color,border-color] transition-[background-color,border-color,box-shadow] duration-200 ease-out border-b ${headerAppearanceClass}`}
      >
        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 text-achromatic-ink transition-[padding] duration-200 ease-out ${
            isScrolled
              ? 'py-2.5 sm:py-3'
              : 'py-4 sm:py-4.5'
          }`}
        >
          {/* Brand Logo with Divider */}
          <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
            <motion.div
              whileHover={{ opacity: 0.85, transition: smoothSpring }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3.5"
            >
              <SpliceFullLogo
                className={`w-auto text-current transition-all duration-300 ease-out ${
                  isScrolled ? 'h-8 sm:h-9' : 'h-10 sm:h-11'
                }`}
              />
              <div
                className={`w-[1px] ml-1 hidden sm:block bg-black/10 dark:bg-white/[0.08] transition-all duration-300 ease-out ${
                  isScrolled ? 'h-5 sm:h-6' : 'h-7 sm:h-8'
                }`}
              />
            </motion.div>
          </Link>

          {/* Centered Navigation Links */}
          <nav
            className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center font-sans font-medium transition-all duration-300 ease-out text-achromatic-muted ${
              isScrolled
                ? 'gap-6 lg:gap-7 text-xs sm:text-sm'
                : 'gap-7 lg:gap-8 text-[15px] sm:text-base'
            }`}
          >
            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/store"
                className={`transition-colors hover:text-achromatic-ink ${
                  pathname === '/store' ? 'text-achromatic-ink font-bold' : ''
                }`}
              >
                MCP Store
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/cowork"
                className={`transition-colors hover:text-achromatic-ink ${
                  pathname === '/cowork' ? 'text-saffron font-bold' : ''
                }`}
              >
                CoWork
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/#comparison"
                className="transition-colors hover:text-achromatic-ink"
              >
                Comparison
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/playground"
                className={`transition-colors hover:text-achromatic-ink ${
                  pathname === '/playground' ? 'text-saffron font-bold' : ''
                }`}
              >
                Playground
              </Link>
            </motion.div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Circular Theme Toggle */}
            <motion.div
              whileHover={{ rotate: 20, transition: rubberySpring }}
              whileTap={{ scale: 0.92 }}
              className="inline-flex items-center justify-center"
            >
              <ThemeToggle isScrolled={isScrolled} />
            </motion.div>

            {/* Authenticated User Status or Signup LotusButton */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/cowork"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-achromatic-surface text-xs font-mono text-achromatic-ink hover:border-saffron/40 transition"
                  title={`Signed in as ${user.name}`}
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
                  <span className="max-w-[100px] truncate sm:max-w-[140px] font-medium">{user.name}</span>
                </Link>
                <button
                  onClick={() => logout()}
                  className="p-2 text-achromatic-muted hover:text-achromatic-ink hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <LotusButton
                href="/signup?redirect=/cowork"
                className={isScrolled ? 'btn-lotus-compact shadow-xs' : ''}
              >
                Signup
              </LotusButton>
            )}
          </div>
        </div>
      </header>

      {/* Spacer so page content begins seamlessly below the fixed navbar */}
      <div className="h-[76px] sm:h-[84px] w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </>
  );
}

