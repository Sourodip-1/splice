'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LotusButton } from '@/components/CraftButtons';
import { rubberySpring, smoothSpring } from '@/lib/animate-ui';
import Grainient from '@/components/Grainient';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Sticky Navigation Wrapper - Smoothly transitions up and small on scroll */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 pointer-events-none ${
          isScrolled
            ? 'pt-2 sm:pt-3 px-3 sm:px-6'
            : 'pt-0 px-0 bg-achromatic-bg/90 backdrop-blur-sm'
        }`}
      >
        <div
          className={`relative mx-auto flex items-center justify-between pointer-events-auto transition-all duration-300 ${
            isScrolled
              ? 'max-w-4xl lg:max-w-5xl rounded-full px-5 sm:px-7 py-2 sm:py-2.5 shadow-[0_12px_40px_rgba(217,83,30,0.22)] border border-[#F05A28]/45 text-white'
              : 'max-w-7xl px-6 sm:px-8 py-4.5 sm:py-5 border-transparent bg-transparent text-achromatic-ink'
          }`}
        >
          {/* Scrolled Saffron Grainient Glassmorphism Background Canvas */}
          <div
            className={`absolute inset-0 -z-10 rounded-full overflow-hidden transition-opacity duration-300 pointer-events-none ${
              isScrolled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Grainient
              colors={[
                '#190a04', // deep obsidian saffron root
                '#3c1406',
                '#852707',
                '#cc4616',
                '#f05a28', // vibrant saffron
                '#ffa073', // golden saffron highlight
              ]}
              angle={50}
              flow={0.75}
              speed={0.4}
              silk={0.3}
              grainAmount={0.14}
              grainSize={1.3}
              grainAnimated={true}
              contrast={1.12}
              saturation={1.25}
              interactive={false}
              className="w-full h-full"
            />
            {/* Glassmorphism Backdrop Blur & Tint Filter */}
            <div className="absolute inset-0 backdrop-blur-xl bg-[#0C0C0C]/50 dark:bg-[#050505]/65 border border-white/10 dark:border-white/5" />
          </div>

          {/* Brand Logo with Divider */}
          <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
            <motion.div
              whileHover={{ opacity: 0.85, transition: smoothSpring }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3.5"
            >
              <SpliceFullLogo
                className={`w-auto transition-all duration-300 ${
                  isScrolled ? 'h-8 sm:h-9 text-white' : 'h-10 sm:h-11 text-achromatic-ink'
                }`}
              />
              <div
                className={`w-[1px] ml-1 hidden sm:block transition-all duration-300 ${
                  isScrolled ? 'h-5 sm:h-6 bg-white/20' : 'h-7 sm:h-8 bg-achromatic-border'
                }`}
              />
            </motion.div>
          </Link>

          {/* Centered Navigation Links */}
          <nav
            className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center font-sans font-medium transition-all duration-300 ${
              isScrolled
                ? 'gap-6 lg:gap-8 text-xs sm:text-sm text-white/80'
                : 'gap-9 lg:gap-10 text-[15px] sm:text-base text-achromatic-muted'
            }`}
          >
            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/store"
                className={`transition-colors ${
                  isScrolled
                    ? pathname === '/store'
                      ? 'text-white font-bold'
                      : 'hover:text-white'
                    : pathname === '/store'
                      ? 'text-achromatic-ink font-bold'
                      : 'hover:text-achromatic-ink'
                }`}
              >
                MCP Store
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/#calculator"
                className={`transition-colors ${
                  isScrolled ? 'hover:text-white' : 'hover:text-achromatic-ink'
                }`}
              >
                Calculator
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -1, transition: rubberySpring }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/playground"
                className={`transition-colors ${
                  pathname === '/playground'
                    ? 'text-saffron font-bold'
                    : isScrolled
                      ? 'hover:text-white'
                      : 'hover:text-achromatic-ink'
                }`}
              >
                Playground
              </Link>
            </motion.div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Circular Theme Toggle */}
            <motion.div whileHover={{ rotate: 20, transition: rubberySpring }} whileTap={{ scale: 0.92 }}>
              <ThemeToggle className={isScrolled ? 'w-8 h-8' : 'w-9 h-9'} />
            </motion.div>

            {/* Lotus Bloom Fill Signup Button */}
            <LotusButton
              href="/signup"
              className={isScrolled ? '!py-2 !px-4 !text-xs !gap-2 shadow-sm' : ''}
            >
              Signup
            </LotusButton>
          </div>
        </div>
      </header>
    </>
  );
}

