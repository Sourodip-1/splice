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
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Fixed Navigation Bar - True Glassmorphic Saffron & Grainy Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b backdrop-blur-xl backdrop-saturate-150 ${
          isScrolled
            ? 'border-[#F05A28]/40 bg-[#160703]/65 dark:bg-[#0A0301]/75'
            : 'border-transparent bg-achromatic-bg/85'
        }`}
      >
        {/* Scrolled Saffron Grainient Fluid & Tactile Grain Layers */}
        <div
          className={`absolute inset-0 -z-10 overflow-hidden transition-opacity duration-300 pointer-events-none ${
            isScrolled ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Warm saffron translucent wash */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F05A28]/15 via-[#D9531E]/25 to-[#F05A28]/15" />

          {/* Animated Saffron Grainient Fluid Waves (semi-transparent for true see-through frosted glass) */}
          <div className="absolute inset-0 opacity-40 mix-blend-screen">
            <Grainient
              colors={[
                '#190a04',
                '#3c1406',
                '#852707',
                '#cc4616',
                '#f05a28',
                '#ffa073',
              ]}
              angle={50}
              flow={0.75}
              speed={0.4}
              silk={0.3}
              grainAmount={0.3}
              grainSize={1.4}
              grainAnimated={true}
              contrast={1.2}
              saturation={1.3}
              interactive={false}
              className="w-full h-full"
            />
          </div>

          {/* High-Frequency Frosted Film Grain Overlay Texture */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35 mix-blend-overlay"
            aria-hidden="true"
          >
            <filter id="nav-grain-tex">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#nav-grain-tex)" />
          </svg>
        </div>

        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 transition-all duration-300 ${
            isScrolled
              ? 'py-2.5 sm:py-3 text-white'
              : 'py-4.5 sm:py-5 text-achromatic-ink'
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

      {/* Spacer so page content begins seamlessly below the fixed navbar */}
      <div className="h-[76px] sm:h-[84px] w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </>
  );
}

