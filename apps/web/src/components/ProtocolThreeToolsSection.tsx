'use client';

import React from 'react';
import Link from 'next/link';

export default function ProtocolThreeToolsSection() {
  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
          Protocol Architecture
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink mt-2 tracking-tight">
          The 3-Tool Code Mode Runtime
        </h2>
        <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono">
          How Splice replaces 500+ bloated OpenAPI endpoint tools with 3 sandboxed primitives.
        </p>
      </div>

      {/* 3 Grainy SVG Studio Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
        {/* Card 1: search() — In-Sandbox Filter */}
        <article className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-xl hover:border-zinc-400 dark:hover:border-zinc-700">
          <div
            className="group relative flex aspect-[16/7.5] items-center justify-center overflow-hidden rounded-2xl isolate"
            style={{
              background: `radial-gradient(58% 82% at 50% 48%, #E9D5FF 0%, rgba(233,213,255,0) 66%), radial-gradient(65% 65% at 50% 0%, #7C3AED 0%, rgba(124,58,237,0) 72%), radial-gradient(65% 65% at 50% 108%, #C084FC 0%, rgba(192,132,252,0) 74%), linear-gradient(180deg, #7C3AED 0%, #9333EA 48%, #C084FC 100%)`,
            }}
          >
            {/* Center Atmospheric Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0) 58%)`,
              }}
            />

            {/* Rotating Sacred Geometry Watermark */}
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

            {/* Emblem: Scalloped Chakra Discovery Seal with Globe Reticle */}
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-chakra-search" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
                  </radialGradient>
                </defs>
                {/* 8-Point Scalloped Chakra Seal */}
                <path
                  fillRule="evenodd"
                  d="M32 6 C35 12 40 13 46 12 C47 18 50 22 56 26 C53 31 53 33 56 38 C50 42 47 46 46 52 C40 51 35 52 32 58 C29 52 24 51 18 52 C17 46 14 42 8 38 C11 33 11 31 8 26 C14 22 17 18 18 12 C24 13 29 12 32 6 Z"
                  fill="url(#frost-chakra-search)"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                {/* Globe Sphere & Reticle Spark */}
                <circle cx="32" cy="32" r="14" stroke="#7C3AED" strokeWidth="2.2" opacity="0.9" />
                <ellipse cx="32" cy="32" rx="6" ry="14" stroke="#7C3AED" strokeWidth="1.6" opacity="0.8" />
                <line x1="18" y1="32" x2="46" y2="32" stroke="#7C3AED" strokeWidth="1.6" opacity="0.8" />
                <polygon points="32,28 34.5,32 32,36 29.5,32" fill="#7C3AED" />
              </svg>
            </div>
          </div>

          {/* Card Content */}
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
        </article>

        {/* Card 2: describe() — Just-In-Time Hydration */}
        <article className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-xl hover:border-zinc-400 dark:hover:border-zinc-700">
          <div
            className="group relative flex aspect-[16/7.5] items-center justify-center overflow-hidden rounded-2xl isolate"
            style={{
              background: `radial-gradient(58% 82% at 50% 48%, #FFEDD5 0%, rgba(255,237,213,0) 66%), radial-gradient(65% 65% at 50% 0%, #EA580C 0%, rgba(234,88,12,0) 72%), radial-gradient(65% 65% at 50% 108%, #F97316 0%, rgba(249,115,22,0) 74%), linear-gradient(180deg, #EA580C 0%, #FB923C 48%, #FDBA74 100%)`,
            }}
          >
            {/* Center Atmospheric Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0) 58%)`,
              }}
            />

            {/* Rotating Sacred Geometry Watermark */}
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
                <filter id="grain-saffron-flame" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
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
              <rect width="320" height="200" filter="url(#grain-saffron-flame)" />
            </svg>

            {/* Emblem: Sacred Lotus Blossom Seal */}
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-chakra-describe" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
                  </radialGradient>
                </defs>
                {/* 8-Point Scalloped Chakra Seal */}
                <path
                  fillRule="evenodd"
                  d="M32 6 C35 12 40 13 46 12 C47 18 50 22 56 26 C53 31 53 33 56 38 C50 42 47 46 46 52 C40 51 35 52 32 58 C29 52 24 51 18 52 C17 46 14 42 8 38 C11 33 11 31 8 26 C14 22 17 18 18 12 C24 13 29 12 32 6 Z"
                  fill="url(#frost-chakra-describe)"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                {/* Stylized Lotus Petals */}
                <path d="M32 40C24 39 18 34 16 27C21 26 27 30 32 40Z" fill="#EA580C" opacity="0.85" />
                <path d="M32 40C40 39 46 34 48 27C43 26 37 30 32 40Z" fill="#EA580C" opacity="0.85" />
                <path d="M32 17C35 24 36 32 32 40C28 32 29 24 32 17Z" fill="#EA580C" />
                <circle cx="32" cy="44" r="2" fill="#EA580C" />
              </svg>
            </div>
          </div>

          {/* Card Content */}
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
        </article>

        {/* Card 3: FeatureExecuteCard (Exact component specification from user) */}
        <article className="group rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-300 hover:shadow-xl hover:border-zinc-400 dark:hover:border-zinc-700">
          <div
            className="group relative flex aspect-[16/7.5] items-center justify-center overflow-hidden rounded-2xl isolate"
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
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
              <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="frost-chakra-shield-export" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.62" />
                  </radialGradient>
                </defs>
                {/* Scalloped 8-point chakra seal with center shield cutout */}
                <path
                  fillRule="evenodd"
                  d="M32 6 C35 12 40 13 46 12 C47 18 50 22 56 26 C53 31 53 33 56 38 C50 42 47 46 46 52 C40 51 35 52 32 58 C29 52 24 51 18 52 C17 46 14 42 8 38 C11 33 11 31 8 26 C14 22 17 18 18 12 C24 13 29 12 32 6 Z
                     M32 20 L42 23.5 V33 C42 39.2 37.6 43.4 32 45.5 C26.4 43.4 22 39.2 22 33 V23.5 L32 20 Z"
                  fill="url(#frost-chakra-shield-export)"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                {/* Crisp Checkmark inside shield */}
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
              Run validated tool calls inside a sandboxed runtime with cryptographic verification and zero leaks.
            </p>
            <Link
              href="/playground"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-saffron transition-colors"
            >
              <span>Open Sandbox</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
