'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LotusButton } from '@/components/CraftButtons';
import { rubberySpring, smoothSpring } from '@/lib/animate-ui';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverMarquee, setIsOverMarquee] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const marqueeEl = document.getElementById('featured-catalog');
      if (marqueeEl) {
        const rect = marqueeEl.getBoundingClientRect();
        // The navbar is fixed top-0 with ~70-84px height.
        // It stays fully opaque while any part of the marquee is under the navbar:
        setIsOverMarquee(rect.top <= 85 && rect.bottom >= 0);
      } else {
        setIsOverMarquee(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic header appearance:
  // Over marquee section: 100% solid opaque background with zero transparency & zero blur to prevent flicker
  // Everywhere else: light, crisp glassmorphism with high transparency and subtle blur
  const headerAppearanceClass = isOverMarquee
    ? 'border-black/[0.06] dark:border-white/[0.06] bg-[#FAF9F6] dark:bg-[#000000] backdrop-blur-none shadow-sm'
    : isScrolled
    ? 'border-black/[0.06] dark:border-white/[0.06] bg-[#FAF9F6]/25 dark:bg-black/25 backdrop-blur-md shadow-xs'
    : 'border-transparent bg-[#FAF9F6]/10 dark:bg-black/10 backdrop-blur-sm';

  return (
    <>
      {/* Fixed Navigation Bar - Dynamic Frosted Glass with Safe Darker State Over Marquee */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-out border-b ${headerAppearanceClass}`}
      >
        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 transition-all duration-300 ease-out text-achromatic-ink ${
            isScrolled
              ? 'py-2.5 sm:py-3'
              : 'py-4.5 sm:py-5'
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
                ? 'gap-7 lg:gap-8 text-xs sm:text-sm'
                : 'gap-9 lg:gap-10 text-[15px] sm:text-base'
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
                href="/#calculator"
                className="transition-colors hover:text-achromatic-ink"
              >
                Calculator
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

            {/* Lotus Bloom Fill Signup Button */}
            <LotusButton
              href="/signup"
              className={isScrolled ? 'btn-lotus-compact shadow-xs' : ''}
            >
              Signup
            </LotusButton>
          </div>
        </div>
      </header>

      {/* Spacer so page content begins seamlessly below the fixed navbar */}
      <div className="h-[76px] sm:h-[84px] w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </>
  );
}

