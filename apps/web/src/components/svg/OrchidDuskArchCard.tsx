'use client';

import React from 'react';
import { motion } from 'motion/react';

interface OrchidDuskArchCardProps {
  className?: string;
  showMandala?: boolean;
  children?: React.ReactNode;
}

/**
 * OrchidDuskArchCard — React + Tailwind (Grain 50% · Watermark ON · Splice Loader Engine)
 * Features:
 * - Taller architectural aspect ratio reaching up to 01 Context Window Diet
 * - Official splice-loader.svg counter-rotating weave traces with slow, hypnotic timing (5.4s)
 * - Stepping rotating saffron diamond bindu (#E85D2A)
 * - "Lift up" animation applied strictly to the inside designs (arches, watermark, logo) on hover,
 *   keeping the outer card container frame perfectly stable
 * - Multi-layer floating parallax arches (Back & Front Jharokha ogee curves)
 * - Concentric rotating watermark halo
 * - Luminous breathing atmospheric radial vignette
 */
export function OrchidDuskArchCard({
  className = 'w-full aspect-[4/3.85] rounded-[24px] sm:rounded-[32px]',
  showMandala = true,
  children,
}: OrchidDuskArchCardProps) {
  return (
    <div
      className={`group relative overflow-hidden isolate shadow-[0_20px_64px_-12px_rgba(192,148,232,0.45)] dark:shadow-[0_20px_64px_-12px_rgba(192,148,232,0.3)] hover:shadow-[0_28px_80px_-12px_rgba(192,148,232,0.65)] transition-shadow duration-500 cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 400 370"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <style>{`
          .arch-trace-a {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: arch-orbit-a 5.4s linear infinite;
          }
          .arch-trace-b {
            stroke-dasharray: 36 75;
            stroke-linecap: round;
            animation: arch-orbit-b 5.4s linear infinite;
          }
          .arch-bindu {
            transform-box: fill-box;
            transform-origin: center;
            animation: arch-bindu-step 5.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
          @keyframes arch-orbit-a {
            from { stroke-dashoffset: 0; }
            to   { stroke-dashoffset: -111; }
          }
          @keyframes arch-orbit-b {
            from { stroke-dashoffset: 0; }
            to   { stroke-dashoffset: 111; }
          }
          @keyframes arch-bindu-step {
            0%   { transform: rotate(0deg) scale(1); }
            25%  { transform: rotate(0deg) scale(1.2); }
            50%  { transform: rotate(90deg) scale(1); }
            75%  { transform: rotate(90deg) scale(1.2); }
            100% { transform: rotate(180deg) scale(1); }
          }
        `}</style>
        <defs>
          {/* Atmospheric Radial Vignette */}
          <radialGradient id="vig-orchid-dusk-arch" cx="50%" cy="36%" r="76%" fx="50%" fy="34%">
            <stop offset="0%" stopColor="#FBF4FE" />
            <stop offset="52%" stopColor="#DFC5F5" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#BE94E8" />
          </radialGradient>

          {/* Back cusped Jharokha arch vertical fade gradient */}
          <linearGradient id="arch-back-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#9B62D4" stopOpacity="0.94" />
            <stop offset="50%" stopColor="#BD92E8" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#EADBF9" stopOpacity="0.14" />
          </linearGradient>

          {/* Front nested cusped Jharokha arch vertical fade gradient */}
          <linearGradient id="arch-front-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#8E52CD" stopOpacity="0.96" />
            <stop offset="62%" stopColor="#DCBFFA" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FAF5FE" stopOpacity="0.08" />
          </linearGradient>

          {/* Foreground bottom side-scallops */}
          <linearGradient id="arch-base-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#8E52CD" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#DCBFFA" stopOpacity="0.1" />
          </linearGradient>

          {/* Splice Loader Masks (Exact physical weave cuts from splice-loader.svg) */}
          <mask id="arch-jali-load-m1" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="17.86" cy="32" r="4.6" fill="black" />
            <circle cx="46.14" cy="32" r="4.6" fill="black" />
          </mask>
          <mask id="arch-jali-load-m2" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="white" />
            <circle cx="32" cy="17.86" r="4.6" fill="black" />
            <circle cx="32" cy="46.14" r="4.6" fill="black" />
          </mask>
        </defs>

        {/* Base Atmospheric Canvas */}
        <rect width="400" height="370" fill="#BE94E8" />

        {/* Animated Luminous Radial Glow Vignette */}
        <motion.rect
          width="400"
          height="370"
          fill="url(#vig-orchid-dusk-arch)"
          animate={{ opacity: [0.9, 1, 0.9], scale: [1, 1.03, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '200px 125px' }}
        />

        {/* Inside Designs Group — lifts up smoothly on hover while card container stays stable */}
        <g className="transition-transform duration-700 ease-out group-hover:-translate-y-3">
          {/* Sacred Star Bindu Sparkles */}
          <g className="sacred-star-bindus">
            <motion.path
              d="M 200 42 L 202 46 L 206 48 L 202 50 L 200 54 L 198 50 L 194 48 L 198 46 Z"
              fill="#FFFFFF"
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '200px 48px' }}
            />
            <motion.path
              d="M 108 82 L 109.8 85.5 L 113.5 87 L 109.8 88.5 L 108 92 L 106.2 88.5 L 102.5 87 L 106.2 85.5 Z"
              fill="#FFFFFF"
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{ transformOrigin: '108px 87px' }}
            />
            <motion.path
              d="M 292 80 L 293.8 83.5 L 297.5 85 L 293.8 86.5 L 292 90 L 290.2 86.5 L 286.5 85 L 290.2 83.5 Z"
              fill="#FFFFFF"
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
              style={{ transformOrigin: '292px 85px' }}
            />
          </g>

          {/* Animated Concentric Dotted Watermark Halo */}
          <motion.g
            className="arch-watermark-detail"
            stroke="#FFFFFF"
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '200px 122px' }}
          >
            <circle cx="200" cy="122" r="62" strokeWidth="1.2" strokeOpacity="0.32" strokeDasharray="3 6" />
            <circle cx="200" cy="122" r="82" strokeWidth="0.8" strokeOpacity="0.18" strokeDasharray="2 8" />
          </motion.g>

          {/* Layer 1 (Back): Animated Wide Multi-Cusped Mughal / Jharokha Arch */}
          <motion.g
            className="arch-layer-back"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M-12 385 V315 C14 270 58 262 88 294 C92 245 122 224 162 226 C180 227 194 206 200 185 C206 206 220 227 238 226 C278 224 308 245 312 294 C342 262 386 270 412 315 V385 Z"
              fill="url(#arch-back-orchid-dusk-arch)"
            />
          </motion.g>

          {/* Layer 2 (Front): Animated Nested Foreground Cusped Jharokha Arch + Scallops */}
          <motion.g
            className="arch-layer-front"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <path
              d="M58 385 C68 365 90 358 106 374 C110 326 138 308 168 310 C184 311 195 298 200 275 C205 298 216 311 232 310 C262 308 290 326 294 374 C310 358 332 365 342 385 Z"
              fill="url(#arch-front-orchid-dusk-arch)"
            />
            {/* Subtle side foreground scallops */}
            <path d="M-4 385 C12 356 42 354 58 385 Z" fill="url(#arch-base-orchid-dusk-arch)" />
            <path d="M342 385 C358 354 388 356 404 385 Z" fill="url(#arch-base-orchid-dusk-arch)" />
          </motion.g>

          {/* Signature Splice Loader Logo (Hypnotic Slow Weave Traces + Stepping Saffron Bindu) */}
          {showMandala && (
            <g
              className="arch-mandala-crest transition-transform duration-700 ease-out group-hover:scale-105"
              transform="translate(200, 122) scale(1.25) translate(-32, -32)"
            >
              {/* Base Structural White Track (opacity 0.22) */}
              <g mask="url(#arch-jali-load-m1)" opacity="0.22">
                <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(45 32 32)" stroke="#FFFFFF" strokeWidth="2.8" />
              </g>
              <g mask="url(#arch-jali-load-m2)" opacity="0.22">
                <rect x="10" y="22" width="44" height="20" rx="10" transform="rotate(-45 32 32)" stroke="#FFFFFF" strokeWidth="2.8" />
              </g>

              {/* Active Slow Counter-Rotating Weave Traces from splice-loader.svg */}
              <g mask="url(#arch-jali-load-m1)">
                <rect
                  className="arch-trace-a"
                  x="10"
                  y="22"
                  width="44"
                  height="20"
                  rx="10"
                  transform="rotate(45 32 32)"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                />
              </g>
              <g mask="url(#arch-jali-load-m2)">
                <rect
                  className="arch-trace-b"
                  x="10"
                  y="22"
                  width="44"
                  height="20"
                  rx="10"
                  transform="rotate(-45 32 32)"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                />
              </g>

              {/* Central Saffron Bindu Diamond (Stepping Rotation + Breathe Pulse from splice-loader.svg) */}
              <path
                className="arch-bindu"
                d="M 32 26.5 L 37.5 32 L 32 37.5 L 26.5 32 Z"
                fill="#E85D2A"
              />
            </g>
          )}
        </g>
      </svg>

      {/* Optional Foreground Content */}
      {children && <div className="absolute inset-0 z-10 flex items-center justify-center p-6">{children}</div>}

      {/* 50% Contrast-Boosted SVG Grain Filter Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay z-20"
        style={{ opacity: 0.5 }}
        viewBox="0 0 320 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="grain-orchid-dusk-arch"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
              result="n"
            />
            <feColorMatrix type="saturate" values="0" in="n" result="g" />
            <feComponentTransfer in="g">
              <feFuncR type="linear" slope="1.55" intercept="-0.275" />
              <feFuncG type="linear" slope="1.55" intercept="-0.275" />
              <feFuncB type="linear" slope="1.55" intercept="-0.275" />
              <feFuncA type="linear" slope="0.85" intercept="0" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="320" height="200" filter="url(#grain-orchid-dusk-arch)" />
      </svg>
    </div>
  );
}
