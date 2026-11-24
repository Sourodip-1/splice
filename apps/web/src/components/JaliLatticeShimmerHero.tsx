'use client';

import React, { useRef } from 'react';
import { JaliLatticeShimmerCanvas } from './JaliLatticeShimmerCanvas';

export interface JaliLatticeShimmerHeroProps {
  bundlesCount: number;
  communityCount: number;
  className?: string;
}

export function JaliLatticeShimmerHero({
  bundlesCount,
  communityCount,
  className = '',
}: JaliLatticeShimmerHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosRef = useRef({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mousePosRef.current = {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, 1 - y)),
    };
  };

  const handleMouseLeave = () => {
    mousePosRef.current = { x: 0.5, y: 0.5 };
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative isolate overflow-hidden pt-6 sm:pt-10 pb-8 sm:pb-10 mb-6 border-b border-[#E5DFD5] dark:border-[#222222] select-none ${className}`}
    >
      {/* Background WebGL Shimmer Canvas with Soft Vignette Blurs */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        {/* WebGL Canvas with subtle radial perimeter mask */}
        <div
          className="w-full h-full"
          style={{
            maskImage: 'radial-gradient(ellipse 92% 80% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 50% 50%, black 40%, transparent 100%)',
          }}
        >
          <JaliLatticeShimmerCanvas
            className="w-full h-full block"
            mousePosRef={mousePosRef}
          />
        </div>

        {/* ======================================================== */}
        {/* Soft Theme Blur & Vignette: Top, Left, and Right         */}
        {/* Blends smoothly into Crisp White/Ivory & Obsidian Dark   */}
        {/* ======================================================== */}

        {/* 1. Top Color Blur & Fade */}
        <div
          className="absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#FAF9F6] dark:from-[#000000] via-[#FAF9F6]/80 dark:via-[#000000]/80 to-transparent pointer-events-none backdrop-blur-[3px]"
          aria-hidden="true"
        />

        {/* 2. Left Color Blur & Fade */}
        <div
          className="absolute inset-y-0 left-0 w-24 sm:w-48 md:w-64 bg-gradient-to-r from-[#FAF9F6] dark:from-[#000000] via-[#FAF9F6]/85 dark:via-[#000000]/85 to-transparent pointer-events-none backdrop-blur-[3px]"
          aria-hidden="true"
        />

        {/* 3. Right Color Blur & Fade */}
        <div
          className="absolute inset-y-0 right-0 w-24 sm:w-48 md:w-64 bg-gradient-to-l from-[#FAF9F6] dark:from-[#000000] via-[#FAF9F6]/85 dark:via-[#000000]/85 to-transparent pointer-events-none backdrop-blur-[3px]"
          aria-hidden="true"
        />

        {/* 4. Bottom Color Blur & Fade (Smooth transition into hairline divider) */}
        <div
          className="absolute inset-x-0 bottom-0 h-12 sm:h-16 bg-gradient-to-t from-[#FAF9F6] dark:from-[#000000] via-[#FAF9F6]/75 dark:via-[#000000]/75 to-transparent pointer-events-none backdrop-blur-[1px]"
          aria-hidden="true"
        />
      </div>

      {/* Hero Typography & Live Counts */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 px-1">
        <div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
            MCP Store &amp; Registry
          </h1>

          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-xl leading-relaxed">
            1,028+ pre-compiled and community MCP servers compiled down to sub-1.5k tokens.
          </p>
        </div>

        {/* Minimal Live Counters */}
        <div className="flex items-center gap-3 font-mono text-xs text-achromatic-muted shrink-0">
          <span>
            Thin: <strong className="text-achromatic-ink font-semibold">{bundlesCount}</strong>
          </span>
          <span className="text-[#E5DFD5] dark:text-[#262626]">/</span>
          <span>
            Community: <strong className="text-achromatic-ink font-semibold">{communityCount}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default JaliLatticeShimmerHero;
