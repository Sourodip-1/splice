'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, Check, Terminal, RefreshCw } from 'lucide-react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { rubberySpring } from '@/lib/animate-ui';

interface LanguageScript {
  code: string;
  language: string;
  text: string;
  palette: {
    gradient: string;
    glow: string;
  };
}

const LANGUAGES: LanguageScript[] = [
  {
    code: 'EN',
    language: 'English',
    text: 'SPLICE',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #D4EFF1 0%, rgba(212,239,241,0) 68%), radial-gradient(58% 72% at 14% 18%, #3BA39C 0%, rgba(59,163,156,0) 70%), radial-gradient(58% 72% at 88% 82%, #8FC2D9 0%, rgba(143,194,217,0) 70%), linear-gradient(135deg, #2D8680 0%, #3BA39C 50%, #76B4D0 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(59,163,156,0.65) 0%, rgba(143,194,217,0.3) 50%, rgba(59,163,156,0) 75%)',
    },
  },
  {
    code: 'HI',
    language: 'Hindi',
    text: 'स्प्लाइस',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #F8BA88 0%, rgba(248,186,136,0) 68%), radial-gradient(58% 72% at 14% 18%, #EC8E42 0%, rgba(236,142,66,0) 70%), radial-gradient(58% 72% at 88% 82%, #D9723F 0%, rgba(217,114,63,0) 70%), linear-gradient(135deg, #EC8E42 0%, #E06B38 50%, #C85626 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(236,142,66,0.65) 0%, rgba(224,107,56,0.3) 50%, rgba(236,142,66,0) 75%)',
    },
  },
  {
    code: 'BN',
    language: 'Bengali',
    text: 'স্প্লাইস',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #FDE8D4 0%, rgba(253,232,212,0) 68%), radial-gradient(58% 72% at 14% 18%, #EC7A91 0%, rgba(236,122,145,0) 70%), radial-gradient(58% 72% at 88% 82%, #F6B97A 0%, rgba(246,185,122,0) 70%), linear-gradient(135deg, #E66680 0%, #EC7A91 50%, #F6B97A 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(236,122,145,0.65) 0%, rgba(246,185,122,0.3) 50%, rgba(236,122,145,0) 75%)',
    },
  },
  {
    code: 'SA',
    language: 'Sanskrit',
    text: 'सन्धानम्',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #FEF3C7 0%, rgba(254,243,199,0) 68%), radial-gradient(58% 72% at 14% 18%, #D97706 0%, rgba(217,119,6,0) 70%), radial-gradient(58% 72% at 88% 82%, #B45309 0%, rgba(180,83,9,0) 70%), linear-gradient(135deg, #F59E0B 0%, #D97706 50%, #92400E 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(217,119,6,0.65) 0%, rgba(245,158,11,0.3) 50%, rgba(217,119,6,0) 75%)',
    },
  },
  {
    code: 'TA',
    language: 'Tamil',
    text: 'ஸ்ப்ளைஸ்',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #E8ECFF 0%, rgba(232,236,255,0) 68%), radial-gradient(58% 72% at 14% 18%, #7682E6 0%, rgba(118,130,230,0) 70%), radial-gradient(58% 72% at 88% 82%, #C5CCFA 0%, rgba(197,204,250,0) 70%), linear-gradient(135deg, #6370E0 0%, #7B88E8 50%, #A9B3F7 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(123,136,232,0.65) 0%, rgba(158,168,245,0.3) 50%, rgba(123,136,232,0) 75%)',
    },
  },
  {
    code: 'JA',
    language: 'Japanese',
    text: 'スプライス',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #F3E8FF 0%, rgba(243,232,255,0) 68%), radial-gradient(58% 72% at 14% 18%, #9333EA 0%, rgba(147,51,234,0) 70%), radial-gradient(58% 72% at 88% 82%, #C084FC 0%, rgba(192,132,252,0) 70%), linear-gradient(135deg, #7E22CE 0%, #9333EA 50%, #C084FC 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(147,51,234,0.65) 0%, rgba(192,132,252,0.3) 50%, rgba(147,51,234,0) 75%)',
    },
  },
  {
    code: 'TE',
    language: 'Telugu',
    text: 'సంధానము',
    palette: {
      gradient:
        'radial-gradient(58% 84% at 50% 48%, #D7E7D2 0%, rgba(215,231,210,0) 66%), radial-gradient(65% 65% at 50% 0%, #86BE5E 0%, rgba(134,190,94,0) 72%), radial-gradient(65% 65% at 50% 108%, #B5CCD4 0%, rgba(181,204,212,0) 74%), linear-gradient(180deg, #6EA846 0%, #86BE5E 48%, #A3C5B8 100%)',
      glow: 'radial-gradient(circle at 50% 40%, rgba(134,190,94,0.65) 0%, rgba(181,204,212,0.3) 50%, rgba(134,190,94,0) 75%)',
    },
  },
];

export function Footer() {
  const pathname = usePathname();
  const [activeLangIndex, setActiveLangIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [isSplashOpen, setIsSplashOpen] = useState(false);

  // Fast & dynamic language cycling every 2.1s (pauses while hovering)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveLangIndex((prev) => (prev + 1) % LANGUAGES.length);
    }, 2100);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Do not render public monumental footer inside dashboard pages
  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  const currentLang = LANGUAGES[activeLangIndex];

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx @splice-mcp/splice serve ./openapi.json --port 8080');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <>
      <footer className="relative w-full border-t border-black/10 dark:border-white/10 bg-achromatic-bg pt-16 sm:pt-20 pb-12 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-6 space-y-16 sm:space-y-20">
          {/* ========================================================= */}
          {/* TOP SECTION: Official Logo, Description, Install, & Nav   */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-black/[0.08] dark:border-white/[0.08]">
            {/* Brand Intro with Proper Official Logo - Zero Dots */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-block group">
                <SpliceFullLogo className="h-9 sm:h-10 w-auto text-achromatic-ink transition-opacity group-hover:opacity-85" />
              </Link>

              <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed max-w-md font-sans">
                The open-source code mode engine compiling bloated OpenAPI schemas down to 3 sandboxed primitives. 99.9% prompt context diet for autonomous agents.
              </p>

              {/* Specification Meta Row - Pure typographic division without colored dots */}
              <div className="text-[11px] font-mono text-achromatic-muted flex flex-wrap items-center gap-2 pt-1">
                <span>Air-Gapped QuickJS Isolate</span>
                <span className="text-black/20 dark:text-white/20">/</span>
                <span>Sub-1.5k Token Footprint</span>
                <span className="text-black/20 dark:text-white/20">/</span>
                <span>Apache-2.0</span>
              </div>

              {/* Instant Terminal Command Bar */}
              <div className="pt-2">
                <div className="flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/40 font-mono text-xs max-w-md group hover:border-black/25 dark:hover:border-white/25 transition-colors">
                  <div className="flex items-center gap-2 text-achromatic-ink truncate">
                    <Terminal className="w-3.5 h-3.5 text-saffron shrink-0" />
                    <span className="select-all truncate text-[11px] sm:text-xs">
                      npx @splice-mcp/splice serve ./openapi.json
                    </span>
                  </div>
                  <button
                    onClick={handleCopyCli}
                    className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 text-achromatic-muted hover:text-achromatic-ink transition-colors cursor-pointer shrink-0"
                    title="Copy command"
                    aria-label="Copy command"
                  >
                    {copiedCli ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation Grid (4 Columns) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 font-mono text-xs">
              {/* Col 1: Protocol Architecture */}
              <div className="space-y-3">
                <span className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] block">
                  Protocol
                </span>
                <ul className="space-y-2 text-[11px] text-achromatic-muted">
                  <li>
                    <Link href="/#protocol" className="hover:text-saffron transition-colors">
                      search() Discovery
                    </Link>
                  </li>
                  <li>
                    <Link href="/#protocol" className="hover:text-saffron transition-colors">
                      describe() Schema JIT
                    </Link>
                  </li>
                  <li>
                    <Link href="/#protocol" className="hover:text-saffron transition-colors">
                      execute() Wasm QuickJS
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs#comparison" className="hover:text-saffron transition-colors">
                      Token Diet Benchmark
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs" className="hover:text-saffron transition-colors">
                      Spec v1.0 Whitepaper
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 2: Pre-Compiled MCPs */}
              <div className="space-y-3">
                <span className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] block">
                  Registry
                </span>
                <ul className="space-y-2 text-[11px] text-achromatic-muted">
                  <li>
                    <Link href="/store" className="hover:text-saffron transition-colors flex items-center gap-1">
                      <span>Stripe Payments</span>
                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">-99.4%</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/store" className="hover:text-saffron transition-colors flex items-center gap-1">
                      <span>GitHub v3 REST</span>
                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">-99.5%</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/store" className="hover:text-saffron transition-colors flex items-center gap-1">
                      <span>Slack Web API</span>
                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">-99.6%</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/store" className="hover:text-saffron transition-colors flex items-center gap-1">
                      <span>Neon Serverless</span>
                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">-97.9%</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/store" className="hover:text-saffron transition-colors font-bold text-achromatic-ink">
                      Explore 1,028+ &rarr;
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Developers */}
              <div className="space-y-3">
                <span className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] block">
                  Developers
                </span>
                <ul className="space-y-2 text-[11px] text-achromatic-muted">
                  <li>
                    <Link href="/docs" className="hover:text-saffron transition-colors">
                      Agent Sandbox
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/postpipe/splice"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-saffron transition-colors inline-flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.npmjs.com/package/@splice-mcp/splice"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-saffron transition-colors inline-flex items-center gap-1"
                    >
                      <span>npm CLI Package</span>
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </a>
                  </li>
                  <li>
                    <Link href="/docs" className="hover:text-saffron transition-colors">
                      QuickJS Wasm Core
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup" className="hover:text-saffron transition-colors">
                      Cloud Sync &amp; Auth
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 4: System & Replay */}
              <div className="space-y-3">
                <span className="font-bold text-achromatic-ink uppercase tracking-wider text-[11px] block">
                  System
                </span>
                <ul className="space-y-2 text-[11px] text-achromatic-muted">
                  <li>
                    <span className="text-[10px]">Zero Cloud Egress</span>
                  </li>
                  <li>
                    <span className="text-[10px]">Air-Gapped Sandbox</span>
                  </li>
                  <li>
                    <span className="text-[10px]">Wasm Memory Isolation</span>
                  </li>
                  <li className="pt-2">
                    <motion.button
                      whileHover={{ scale: 1.04, transition: rubberySpring }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setIsSplashOpen(true)}
                      className="px-2.5 py-1.5 rounded-lg border border-saffron/40 hover:border-saffron bg-saffron/5 hover:bg-saffron/10 text-saffron transition-all text-[11px] cursor-pointer inline-flex items-center gap-1.5 font-bold shadow-xs"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Replay Splash</span>
                    </motion.button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* MONUMENTAL CANVAS: Pure Clean Wordmark with Lotus Dome     */}
          {/* Zero HUD, Zero Coordinate Strings, Zero Pills, Zero Dots   */}
          {/* ========================================================= */}
          <div
            className="group relative isolate w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Seamless Ambient Soft Glow Behind Canvas (Crossfaded Opacity Layers) */}
            {LANGUAGES.map((item, idx) => (
              <div
                key={`glow-${item.code}`}
                className="pointer-events-none absolute -inset-6 sm:-inset-10 -z-10 rounded-[36px] sm:rounded-[48px] blur-3xl sm:blur-[64px] transition-opacity duration-700 ease-in-out"
                style={{
                  background: item.palette.glow,
                  opacity: idx === activeLangIndex ? 0.65 : 0,
                }}
                aria-hidden="true"
              />
            ))}

            {/* The Monumental Architectural Canvas Card */}
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[36px] border border-black/15 dark:border-white/15 p-6 sm:p-10 md:p-14 transition-all duration-500 shadow-2xl">
              {/* Stacked Seamless Color Gradient Layers (Crossfaded via Opacity) */}
              {LANGUAGES.map((item, idx) => (
                <div
                  key={`bg-${item.code}`}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-in-out"
                  style={{
                    background: item.palette.gradient,
                    opacity: idx === activeLangIndex ? 1 : 0,
                  }}
                  aria-hidden="true"
                />
              ))}

              {/* 50% Contrast-Boosted SVG Grain Texture Overlay */}
              <svg
                className="pointer-events-none absolute inset-0 w-full h-full mix-blend-overlay opacity-50"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <filter id="footer-grain-mesh" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="noise" />
                    <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
                    <feComponentTransfer in="grayNoise" result="softNoise">
                      <feFuncR type="linear" slope="1.6" intercept="-0.3" />
                      <feFuncG type="linear" slope="1.6" intercept="-0.3" />
                      <feFuncB type="linear" slope="1.6" intercept="-0.3" />
                      <feFuncA type="linear" slope="0.14" intercept="0" />
                    </feComponentTransfer>
                  </filter>
                </defs>
                <rect width="100%" height="100%" filter="url(#footer-grain-mesh)" />
              </svg>

              {/* Architectural Spirograph Lotus Dome Backdrop (Animated Trace from Hero Asset) */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-1000 group-hover:scale-[1.03]"
                viewBox="0 0 800 320"
                preserveAspectRatio="xMidYBottom slice"
                fill="none"
                aria-hidden="true"
              >
                <style>{`
                  .footer-dm-trace {
                    stroke-dasharray: 180 840;
                    stroke-linecap: round;
                    stroke-dashoffset: 1020;
                    opacity: 0;
                    animation: footerDmTrace 6.4s linear infinite;
                  }
                  @keyframes footerDmTrace {
                    0% { stroke-dashoffset: 1020; opacity: 0.15; }
                    30% { opacity: 0.65; }
                    70% { opacity: 0.65; }
                    100% { stroke-dashoffset: 0; opacity: 0.15; }
                  }
                `}</style>
                <defs>
                  <clipPath id="footer-dm-clip">
                    <rect x="0" y="0" width="800" height="320" />
                  </clipPath>
                </defs>

                <g clipPath="url(#footer-dm-clip)">
                  {/* 14 Intersecting Spirograph Dome Arcs - Delicate Faint Hairlines */}
                  <g stroke="#FFFFFF" strokeWidth="0.9" opacity="0.25">
                    <circle cx="237.5" cy="323.3" r="162" />
                    <circle cx="247.3" cy="289.4" r="162" />
                    <circle cx="264.2" cy="258.3" r="162" />
                    <circle cx="287.3" cy="231.5" r="162" />
                    <circle cx="315.6" cy="210.2" r="162" />
                    <circle cx="347.7" cy="195.5" r="162" />
                    <circle cx="382.3" cy="188.0" r="162" />
                    <circle cx="417.7" cy="188.0" r="162" />
                    <circle cx="452.3" cy="195.5" r="162" />
                    <circle cx="484.4" cy="210.2" r="162" />
                    <circle cx="512.7" cy="231.5" r="162" />
                    <circle cx="535.8" cy="258.3" r="162" />
                    <circle cx="552.7" cy="289.4" r="162" />
                    <circle cx="562.5" cy="323.3" r="162" />
                  </g>
                  {/* Animated Line Tracing Arcs */}
                  <g stroke="#FFFFFF" strokeWidth="1.25">
                    <circle className="footer-dm-trace" cx="237.5" cy="323.3" r="162" style={{ animationDelay: '0.00s' }} />
                    <circle className="footer-dm-trace" cx="247.3" cy="289.4" r="162" style={{ animationDelay: '0.28s' }} />
                    <circle className="footer-dm-trace" cx="264.2" cy="258.3" r="162" style={{ animationDelay: '0.56s' }} />
                    <circle className="footer-dm-trace" cx="287.3" cy="231.5" r="162" style={{ animationDelay: '0.84s' }} />
                    <circle className="footer-dm-trace" cx="315.6" cy="210.2" r="162" style={{ animationDelay: '1.12s' }} />
                    <circle className="footer-dm-trace" cx="347.7" cy="195.5" r="162" style={{ animationDelay: '1.40s' }} />
                    <circle className="footer-dm-trace" cx="382.3" cy="188.0" r="162" style={{ animationDelay: '1.68s' }} />
                    <circle className="footer-dm-trace" cx="417.7" cy="188.0" r="162" style={{ animationDelay: '1.96s' }} />
                    <circle className="footer-dm-trace" cx="452.3" cy="195.5" r="162" style={{ animationDelay: '2.24s' }} />
                    <circle className="footer-dm-trace" cx="484.4" cy="210.2" r="162" style={{ animationDelay: '2.52s' }} />
                    <circle className="footer-dm-trace" cx="512.7" cy="231.5" r="162" style={{ animationDelay: '2.80s' }} />
                    <circle className="footer-dm-trace" cx="535.8" cy="258.3" r="162" style={{ animationDelay: '3.08s' }} />
                    <circle className="footer-dm-trace" cx="552.7" cy="289.4" r="162" style={{ animationDelay: '3.36s' }} />
                    <circle className="footer-dm-trace" cx="562.5" cy="323.3" r="162" style={{ animationDelay: '3.64s' }} />
                  </g>
                </g>
              </svg>

              {/* Atmospheric Center Glow */}
              <div
                className="pointer-events-none absolute inset-0 transition-transform duration-1000 group-hover:scale-110"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 65%)',
                }}
              />

              {/* Seamless Morphing Typography Stage: Pure Huge Wordmark */}
              <div className="relative z-10 flex items-center justify-center min-h-[220px] sm:min-h-[280px] md:min-h-[340px] lg:min-h-[400px] w-full text-center">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentLang.code}
                    initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
                    transition={{
                      duration: 0.52,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none px-4"
                  >
                    <h2
                      className={`leading-none select-none text-white drop-shadow-[0_14px_48px_rgba(0,0,0,0.32)] ${
                        currentLang.code === 'EN'
                          ? 'font-sans font-black uppercase tracking-[-0.04em]'
                          : currentLang.code === 'JA'
                          ? 'font-sans font-bold tracking-tight'
                          : 'font-sans font-bold tracking-normal'
                      }`}
                      style={{
                        fontSize: 'clamp(4.2rem, 15vw, 13.5rem)',
                        textShadow: '0 4px 32px rgba(0,0,0,0.25)',
                      }}
                    >
                      {currentLang.text}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* BOTTOM BAR: Colophon, Region Nodes, & Policies (Zero Dots) */}
          {/* ========================================================= */}
          <div className="pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-achromatic-muted">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-achromatic-ink">Splice Protocol</span>
              <span>© {new Date().getFullYear()} Postpipe, Inc.</span>
              <span className="hidden sm:inline text-black/20 dark:text-white/20">/</span>
              <span className="hidden sm:inline">Built for 100k-Tool Agentic Runtimes</span>
            </div>

            {/* Region Node Coordinates - Zero colored dots, sleek slashes */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-[10px] tracking-wider text-achromatic-muted">
              <span>BOM 19.07° N</span>
              <span className="text-black/15 dark:text-white/15">/</span>
              <span>SFO 37.77° W</span>
              <span className="text-black/15 dark:text-white/15">/</span>
              <span>NRT 35.76° E</span>
              <span className="text-black/15 dark:text-white/15">/</span>
              <span>LHR 51.47° W</span>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-achromatic-ink transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-achromatic-ink transition-colors">
                Terms
              </Link>
              <a
                href="https://x.com/postpipe"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-achromatic-ink transition-colors"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Entry Splash Modal / Replay */}
      {isSplashOpen && (
        <SpliceSplashScreen onComplete={() => setIsSplashOpen(false)} />
      )}
    </>
  );
}
