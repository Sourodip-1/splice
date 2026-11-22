'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { smoothSpring } from '@/lib/animate-ui';

export default function ProtocolThreeToolsSection() {
  return (
    <div className="w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={smoothSpring}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
          Protocol Architecture
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink mt-2 tracking-tight">
          The 3-Tool Code Mode Runtime
        </h2>
        <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
          How Splice replaces 500+ bloated OpenAPI endpoint tools with 3 sandboxed primitives.
        </p>
      </motion.div>

      {/* 3 Grainy SVG Studio Feature Cards with Staggered Motion */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
        {/* Card 1: VioletDuskCard — search() In-Sandbox Filter */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.05 }}
          whileHover={{ y: -6 }}
          className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-2xl hover:border-zinc-400 dark:hover:border-zinc-700"
        >
          <div
            className="group relative flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl isolate"
            style={{
              background: `radial-gradient(58% 84% at 50% 48%, #E9D5FF 0%, rgba(233,213,255,0) 68%), radial-gradient(58% 72% at 14% 18%, #7C3AED 0%, rgba(124,58,237,0) 70%), radial-gradient(58% 72% at 88% 82%, #C084FC 0%, rgba(192,132,252,0) 70%), linear-gradient(135deg, #7C3AED 0%, #9333EA 50%, #C084FC 100%)`,
            }}
          >
            {/* Center Atmospheric Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0) 58%)`,
              }}
            />
            {/* Rotating 12-Axis Sacred Geometry Watermark */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 group-hover:rotate-[10deg]"
              viewBox="0 0 320 130"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.35">
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(0 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(30 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(60 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(90 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(120 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(150 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(180 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(210 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(240 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(270 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(300 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(330 160 65)" />
                <circle cx="160" cy="65" r="42" strokeOpacity="0.7" />
                <circle cx="160" cy="65" r="88" strokeOpacity="0.55" />
              </g>
            </svg>
            {/* 50% Contrast-Boosted SVG Grain Filter Overlay */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
              style={{ opacity: 0.5 }}
              viewBox="0 0 320 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <filter id="grain-violet-dusk" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="n" />
                  <feColorMatrix type="saturate" values="0" in="n" result="g" />
                  <feComponentTransfer in="g">
                    <feFuncR type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncG type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncB type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncA type="linear" slope="0.85" intercept="0" />
                  </feComponentTransfer>
                </filter>
              </defs>
              <rect width="320" height="200" filter="url(#grain-violet-dusk)" />
            </svg>
            {/* Emblem: Frosted Scalloped Globe Chakra Seal (Image 10 match) */}
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-globe-chakra" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.52" />
                  </radialGradient>
                </defs>
                {/* Outer Frosted Halo Ring */}
                <circle cx="32" cy="32" r="17.5" fill="url(#frost-globe-chakra)" fillOpacity="0.38" stroke="#FFFFFF" strokeWidth="2.2" />
                {/* Inner Globe Grid */}
                <circle cx="32" cy="32" r="12" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
                <ellipse cx="32" cy="32" rx="6.5" ry="12" stroke="#FFFFFF" strokeWidth="1.4" fill="none" />
                <line x1="20" y1="32" x2="44" y2="32" stroke="#FFFFFF" strokeWidth="1.4" />
                <line x1="32" y1="20" x2="32" y2="44" stroke="#FFFFFF" strokeWidth="1.4" />
                {/* Center 4-Point Star Sparkle */}
                <path d="M32 29 L32.8 31.2 L35 32 L32.8 32.8 L32 35 L31.2 32.8 L29 32 L31.2 31.2 Z" fill="#FFFFFF" />
              </svg>
            </div>
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              01 · DISCOVERY
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              search() — In-Sandbox Filter
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Dynamically discover and filter OpenAPI endpoints inside the QuickJS isolate without system prompt bloat.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Explore Discovery</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>

        {/* Card 2: MarigoldRoseCard — describe() Just-In-Time Hydration */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.14 }}
          whileHover={{ y: -6 }}
          className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-2xl hover:border-zinc-400 dark:hover:border-zinc-700"
        >
          <div
            className="group relative flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl isolate"
            style={{
              background: `radial-gradient(58% 84% at 50% 48%, #FDE3CA 0%, rgba(253,227,202,0) 68%), radial-gradient(58% 72% at 12% 20%, #E87A88 0%, rgba(232,122,136,0) 70%), radial-gradient(58% 72% at 88% 82%, #F3B369 0%, rgba(243,179,105,0) 70%), linear-gradient(135deg, #E87A88 0%, #EE9778 50%, #F3B369 100%)`,
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(255,248,238,0.52) 0%, rgba(255,248,238,0) 58%)`,
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 group-hover:rotate-[10deg]"
              viewBox="0 0 320 130"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="rgba(255,255,225,0.22)" strokeWidth="1.35">
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(0 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(30 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(60 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(90 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(120 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(150 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(180 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(210 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(240 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(270 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(300 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(330 160 65)" />
                <circle cx="160" cy="65" r="42" strokeOpacity="0.7" />
                <circle cx="160" cy="65" r="88" strokeOpacity="0.55" />
              </g>
            </svg>
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
              style={{ opacity: 0.5 }}
              viewBox="0 0 320 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <filter id="grain-marigold-rose" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="n" />
                  <feColorMatrix type="saturate" values="0" in="n" result="g" />
                  <feComponentTransfer in="g">
                    <feFuncR type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncG type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncB type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncA type="linear" slope="0.85" intercept="0" />
                  </feComponentTransfer>
                </filter>
              </defs>
              <rect width="320" height="200" filter="url(#grain-marigold-rose)" />
            </svg>
            {/* Emblem: Frosted Scalloped Lotus Blossom Seal (Image 10 match) */}
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-sun-chakra-export" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.52" />
                  </radialGradient>
                </defs>
                {/* Outer Frosted Halo Ring */}
                <circle cx="32" cy="32" r="17.5" fill="url(#frost-sun-chakra-export)" fillOpacity="0.38" stroke="#FFFFFF" strokeWidth="2.2" />
                {/* 3-Petal Lotus Blossom */}
                <path d="M32 20 C34.5 24.5 35.5 29 32 34 C28.5 29 29.5 24.5 32 20 Z" fill="#FFFFFF" />
                <path d="M32 34 C27.5 33 24 29.5 22 25 C25.5 24 29 27.5 32 34 Z" fill="#FFFFFF" opacity="0.92" />
                <path d="M32 34 C36.5 33 40 29.5 42 25 C38.5 24 35 27.5 32 34 Z" fill="#FFFFFF" opacity="0.92" />
                <circle cx="32" cy="37.5" r="1.8" fill="#FFFFFF" />
              </svg>
            </div>
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              02 · SCHEMA
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              describe() — Just-In-Time Hydration
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Fetches exact parameter types, payload schemas, and authentication scopes on-demand for target operations.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Inspect Schemas</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>

        {/* Card 3: FeatureExecuteCard — execute() Isolated Code Mode */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...smoothSpring, delay: 0.22 }}
          whileHover={{ y: -6 }}
          className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-2xl hover:border-zinc-400 dark:hover:border-zinc-700"
        >
          <div
            className="group relative flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl isolate"
            style={{
              background: `radial-gradient(58% 82% at 50% 48%, #D7E7D2 0%, rgba(215,231,210,0) 66%), radial-gradient(65% 65% at 50% 0%, #86BE5E 0%, rgba(134,190,94,0) 72%), radial-gradient(65% 65% at 50% 108%, #B5CCD4 0%, rgba(181,204,212,0) 74%), linear-gradient(180deg, #86BE5E 0%, #A9CC9D 48%, #B5CCD4 100%)`,
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0) 58%)`,
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 group-hover:rotate-[10deg]"
              viewBox="0 0 320 130"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.35">
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(0 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(30 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(60 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(90 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(120 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(150 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(180 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(210 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(240 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(270 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(300 160 65)" />
                <path d="M160 65 C195 28 242 26 276 65 C242 104 195 102 160 65 Z" transform="rotate(330 160 65)" />
                <circle cx="160" cy="65" r="42" strokeOpacity="0.7" />
                <circle cx="160" cy="65" r="88" strokeOpacity="0.55" />
              </g>
            </svg>
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
              style={{ opacity: 0.5 }}
              viewBox="0 0 320 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <filter id="grain-sage-mint" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="n" />
                  <feColorMatrix type="saturate" values="0" in="n" result="g" />
                  <feComponentTransfer in="g">
                    <feFuncR type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncG type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncB type="linear" slope="1.55" intercept="-0.275" />
                    <feFuncA type="linear" slope="0.85" intercept="0" />
                  </feComponentTransfer>
                </filter>
              </defs>
              <rect width="320" height="200" filter="url(#grain-sage-mint)" />
            </svg>
            {/* Emblem: Frosted Scalloped Chakra Shield with Checkmark */}
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-chakra-shield-export" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.62" />
                  </radialGradient>
                </defs>
                <path
                  fillRule="evenodd"
                  d="M32 6 C35 12 40 13 46 12 C47 18 50 22 56 26 C53 31 53 33 56 38 C50 42 47 46 46 52 C40 51 35 52 32 58 C29 52 24 51 18 52 C17 46 14 42 8 38 C11 33 11 31 8 26 C14 22 17 18 18 12 C24 13 29 12 32 6 Z
                     M32 20 L42 23.5 V33 C42 39.2 37.6 43.4 32 45.5 C26.4 43.4 22 39.2 22 33 V23.5 L32 20 Z"
                  fill="url(#frost-chakra-shield-export)"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M27.5 32.6 L30.8 35.8 L37 29.4"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="space-y-1.5 px-2 pt-4 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              03 · RUNTIME
            </span>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              execute() — Isolated Code Mode
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Runs multi-step API loops, mappings, and transformations in a single LLM turn inside isolated WebAssembly.
            </p>
            <Link
              href="/playground"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Run QuickJS</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
