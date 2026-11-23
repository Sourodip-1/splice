'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, Check, Terminal, RefreshCw } from 'lucide-react';
import { SpliceFullLogo } from '@/components/svg/JaliLogo';
import { TerracottaStepwellCardSvg } from '@/components/svg/TerracottaStepwellCard';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { rubberySpring } from '@/lib/animate-ui';

interface LanguageScript {
  code: string;
  language: string;
  text: string;
  isEditorialSerif?: boolean;
}

const LANGUAGES: LanguageScript[] = [
  {
    code: 'EN',
    language: 'English',
    text: 'Splice',
    isEditorialSerif: true,
  },
  {
    code: 'HI',
    language: 'Hindi',
    text: 'स्प्लाइस',
  },
  {
    code: 'BN',
    language: 'Bengali',
    text: 'স্প্লাইস',
  },
  {
    code: 'SA',
    language: 'Sanskrit',
    text: 'सन्धानम्',
  },
  {
    code: 'TA',
    language: 'Tamil',
    text: 'ஸ்ப்ளைஸ்',
  },
  {
    code: 'JA',
    language: 'Japanese',
    text: 'スプライス',
  },
  {
    code: 'TE',
    language: 'Telugu',
    text: 'సంధానము',
  },
];

export function Footer() {
  const [activeLangIndex, setActiveLangIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [isSplashOpen, setIsSplashOpen] = useState(false);

  // Automatic Smooth Language Cycling every 3.5s (pauses while hovering)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveLangIndex((prev) => (prev + 1) % LANGUAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentLang = LANGUAGES[activeLangIndex];

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx @postpipe/splice serve ./openapi.json --port 8080');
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
            {/* Brand Intro with Proper Official Logo */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-block group">
                <SpliceFullLogo className="h-9 sm:h-10 w-auto text-achromatic-ink transition-opacity group-hover:opacity-85" />
              </Link>

              <p className="text-xs sm:text-sm text-achromatic-muted leading-relaxed max-w-md font-sans">
                The open-source code mode engine compiling bloated OpenAPI schemas down to 3 sandboxed primitives. 99.9% prompt context diet for autonomous agents.
              </p>

              <div className="text-[11px] font-mono text-achromatic-muted flex items-center gap-2 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
                <span>Air-Gapped QuickJS Isolate</span>
                <span className="text-black/20 dark:text-white/20">·</span>
                <span>Sub-1.5k Token Footprint</span>
                <span className="text-black/20 dark:text-white/20">·</span>
                <span>Apache-2.0</span>
              </div>

              {/* Instant Terminal Command Bar */}
              <div className="pt-2">
                <div className="flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-black/40 font-mono text-xs max-w-md group hover:border-black/25 dark:hover:border-white/25 transition-colors">
                  <div className="flex items-center gap-2 text-achromatic-ink truncate">
                    <Terminal className="w-3.5 h-3.5 text-saffron shrink-0" />
                    <span className="select-all truncate text-[11px] sm:text-xs">
                      npx @postpipe/splice serve ./openapi.json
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
                    <Link href="/#comparison" className="hover:text-saffron transition-colors">
                      Token Diet Benchmark
                    </Link>
                  </li>
                  <li>
                    <Link href="/playground" className="hover:text-saffron transition-colors">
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
                    <Link href="/playground" className="hover:text-saffron transition-colors">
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
                      href="https://www.npmjs.com/package/@postpipe/splice"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-saffron transition-colors inline-flex items-center gap-1"
                    >
                      <span>npm CLI Package</span>
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </a>
                  </li>
                  <li>
                    <Link href="/playground" className="hover:text-saffron transition-colors">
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
          {/* TERRACOTTA STEPWELL CARD (No HUD, ONLY Rotating SPLICE)    */}
          {/* ========================================================= */}
          <div
            className="group relative isolate w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient Soft Terracotta Glow Spread Behind Card */}
            <div
              className="pointer-events-none absolute -inset-4 sm:-inset-8 -z-10 rounded-[32px] sm:rounded-[44px] blur-2xl sm:blur-3xl opacity-60 dark:opacity-40 group-hover:opacity-85 group-hover:blur-[48px] transition-all duration-700"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 40%, rgba(222,149,114,0.75) 0%, rgba(194,100,61,0.35) 45%, rgba(176,82,45,0) 75%)',
              }}
              aria-hidden="true"
            />

            {/* Monumental Terracotta Stepwell Architectural Card */}
            <div className="relative overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[#DE9572]/40 dark:border-[#DE9572]/25 shadow-2xl transition-all duration-500 aspect-[16/7] min-h-[260px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[420px] w-full">
              {/* Terracotta Stepwell SVG Background */}
              <TerracottaStepwellCardSvg
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                preserveAspectRatio="none"
              />

              {/* ONLY SPLICE Rotating Between Languages — No HUD, Zero Clutter */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none px-4 pb-[8%] sm:pb-[6%]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentLang.code}
                    initial={{ opacity: 0, y: 16, filter: 'blur(8px)', scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                    exit={{ opacity: 0, y: -16, filter: 'blur(8px)', scale: 1.02 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <h2
                      className={`leading-none select-none text-white drop-shadow-[0_8px_32px_rgba(154,66,33,0.45)] ${
                        currentLang.isEditorialSerif
                          ? 'font-editorial font-normal tracking-tight'
                          : 'font-sans font-bold tracking-normal'
                      }`}
                      style={{
                        fontSize: currentLang.isEditorialSerif
                          ? 'clamp(3.8rem, 12vw, 11rem)'
                          : 'clamp(3.2rem, 10vw, 9.5rem)',
                        textShadow: '0 4px 28px rgba(138,50,18,0.5), 0 1px 3px rgba(138,50,18,0.7)',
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
          {/* BOTTOM BAR: Colophon, Region Nodes, & Policies            */}
          {/* ========================================================= */}
          <div className="pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-achromatic-muted">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-achromatic-ink">Splice Protocol</span>
              <span>© {new Date().getFullYear()} Postpipe, Inc.</span>
              <span className="hidden sm:inline text-achromatic-muted/40">·</span>
              <span className="hidden sm:inline">Built for 100k-Tool Agentic Runtimes</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-[10px]">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
                <span>BOM 19.07° N</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>SFO 37.77° W</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span>NRT 35.76° E</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                <span>LHR 51.47° W</span>
              </span>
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
