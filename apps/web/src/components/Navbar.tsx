'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { LogOut, Menu, Search, X } from 'lucide-react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ZariGrainySilkPill } from '@/components/ZariGrainySilkPill';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  const openCommandPalette = () => {
    if (typeof window === 'undefined') return;
    setMobileMenuOpen(false);
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true, bubbles: true })
    );
  };

  const navLinks = [
    { href: '/store', label: 'MCP Store', active: pathname === '/store' },
    { href: '/cowork', label: 'CoWork', active: pathname?.startsWith('/cowork') },
    { href: '/docs', label: 'Docs', active: pathname === '/docs' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full bg-achromatic-bg transition-[height,border-color,background-color] duration-300 ease-out ${
          isScrolled
            ? 'h-14 border-b border-achromatic-border'
            : 'h-20 border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-6">
          {/* Left: Brand Mark + Reactive Nav Links */}
          <div className="flex items-center gap-12 lg:gap-16 min-w-0">
            <Link
              href="/"
              className="flex items-center shrink-0 text-achromatic-ink transition-all duration-150 hover:opacity-80 active:scale-[0.96]"
            >
              <SpliceFullLogo
                className={`transition-all duration-300 ${isScrolled ? 'h-6' : 'h-7'}`}
              />
            </Link>

            <nav
              className="hidden md:flex items-center gap-2 text-[13px] font-normal"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navLinks.map((item) => {
                const isHovered = hoveredNav === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.href)}
                    className={`relative rounded-md px-2.5 py-1.5 transition-colors active:scale-[0.96] ${
                      item.active
                        ? 'text-achromatic-ink font-medium'
                        : 'text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="navbar-hover-pill"
                        className="absolute inset-0 rounded-md bg-achromatic-elevated"
                        transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {item.active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-2.5 bottom-0 h-[1.5px] bg-achromatic-ink"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: ⌘K trigger, ThemeToggle, Log In, Sign Up, Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-xs text-achromatic-muted transition-all hover:bg-achromatic-surface hover:text-achromatic-ink active:scale-[0.96] cursor-pointer"
              aria-label="Search MCPs and bundles"
              title="Search (⌘K)"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="font-mono text-[11px] text-achromatic-muted">⌘K</kbd>
            </button>

            <ThemeToggle
              isScrolled={true}
              className="border-transparent bg-transparent hover:border-transparent hover:bg-achromatic-surface active:scale-[0.94]"
            />

            {isAuthenticated && user ? (
              <div className="flex items-center gap-1.5">
                <ZariGrainySilkPill
                  label="Dashboard"
                  avatarUrl={user.avatarUrl || '/splice-tab.png'}
                  href="/dashboard"
                />
                <button
                  type="button"
                  onClick={() => logout()}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-achromatic-muted hover:border-achromatic-border hover:bg-achromatic-elevated hover:text-achromatic-ink transition-all active:scale-[0.94] cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="hidden sm:inline-flex h-8 items-center justify-center rounded-md px-2.5 text-[13px] font-medium text-achromatic-muted transition-all hover:bg-achromatic-surface hover:text-achromatic-ink active:scale-[0.96]"
                >
                  Log In
                </Link>
                <Link
                  href="/signup?redirect=/dashboard"
                  className="inline-flex h-8 items-center justify-center rounded-full bg-achromatic-ink px-3.5 text-[13px] font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.96]"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-md text-achromatic-muted transition-all hover:bg-achromatic-surface hover:text-achromatic-ink active:scale-[0.94] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-achromatic-ink/70"
        />

        {/* Feathered Same-Color Blur Apron — softens content gliding beneath the navbar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-full left-0 right-0 h-8 overflow-hidden opacity-100"
        >
          <div
            className="absolute inset-0 bg-gradient-to-b from-achromatic-bg via-achromatic-bg/80 to-transparent"
            style={{
              backdropFilter: 'blur(6px)',
              maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Minimal Solid Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden border-b border-achromatic-border bg-achromatic-bg px-6 py-3"
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-md px-3 py-2 text-sm transition-colors ${
                      item.active
                        ? 'bg-achromatic-elevated text-achromatic-ink font-medium'
                        : 'text-achromatic-muted hover:bg-achromatic-surface hover:text-achromatic-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm text-achromatic-muted transition-colors hover:bg-achromatic-surface hover:text-achromatic-ink cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search className="h-3.5 w-3.5" />
                    <span>Search</span>
                  </span>
                  <kbd className="font-mono text-[11px]">⌘K</kbd>
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for initial 80px header at top of page */}
      <div className="h-20 w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </>
  );
}
