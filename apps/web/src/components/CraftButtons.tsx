'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SpliceLoader } from '@/components/SpliceLoader';
import { Check } from 'lucide-react';

/* =========================================================================
   1. Lotus Bloom Fill Button (Terracotta Saffron)
   Features circular bloom fill on hover, petal rotation, and elevation.
   ========================================================================= */
interface LotusButtonProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function LotusButton({
  href,
  onClick,
  children = 'Signup',
  className = '',
  type = 'button',
  disabled = false,
}: LotusButtonProps) {
  const content = (
    <>
      <span className="lotus-fill" aria-hidden="true">
        <svg className="grain-bg" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="lotus-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="12%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#E3784C" />
              <stop offset="68%" stopColor="#D9531E" />
              <stop offset="100%" stopColor="#96320B" />
            </linearGradient>
            <filter id="lotus-grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" result="n" />
              <feColorMatrix type="saturate" values="0" in="n" result="g" />
              <feComponentTransfer in="g" result="a">
                <feFuncA type="linear" slope="0.34" intercept="0.04" />
              </feComponentTransfer>
              <feBlend in="SourceGraphic" in2="a" mode="overlay" />
            </filter>
          </defs>
          <rect width="200" height="60" fill="url(#lotus-grad)" filter="url(#lotus-grain)" />
        </svg>
      </span>
      <svg className="lotus-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path className="p-l" d="M12 18C8.5 16.5 6 13.5 5.5 9.5C8.5 10.5 10.5 13.5 12 18Z" />
        <path className="p-r" d="M12 18C15.5 16.5 18 13.5 18.5 9.5C15.5 10.5 13.5 13.5 12 18Z" />
        <path className="p-m" d="M12 5C13.8 8.5 14.2 13 12 18C9.8 13 10.2 8.5 12 5Z" />
      </svg>
      <span className="label">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`btn-lotus ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-lotus ${className}`}
    >
      {content}
    </button>
  );
}

/* =========================================================================
   2. Zari Silk Sheen Button (Terracotta Saffron)
   Features golden-sheen sweep, hairline inner frame, and rotating spark.
   ========================================================================= */
interface ZariButtonProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function ZariButton({
  href,
  onClick,
  children = 'Browse 1,028+ Store',
  className = '',
  type = 'button',
  disabled = false,
}: ZariButtonProps) {
  const content = (
    <>
      <svg className="grain-bg" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="zari-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="12%" stopColor="#FFFFFF" />
            <stop offset="38%" stopColor="#E3784C" />
            <stop offset="68%" stopColor="#D9531E" />
            <stop offset="100%" stopColor="#96320B" />
          </linearGradient>
          <filter id="zari-grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" result="n" />
            <feColorMatrix type="saturate" values="0" in="n" result="g" />
            <feComponentTransfer in="g" result="a">
              <feFuncA type="linear" slope="0.34" intercept="0.04" />
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="a" mode="overlay" />
          </filter>
        </defs>
        <rect width="200" height="60" fill="url(#zari-grad)" filter="url(#zari-grain)" />
      </svg>
      <span className="zari-frame" aria-hidden="true" />
      <span className="zari-sheen" aria-hidden="true" />
      <svg className="spark" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
      </svg>
      <span className="label">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`btn-zari ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-zari ${className}`}
    >
      {content}
    </button>
  );
}

/* =========================================================================
   3. Kolam Corner Draw Button (Terracotta Saffron)
   Features 4 animated draw-in corner paths and bindu pop-in on hover.
   ========================================================================= */
interface KolamButtonProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function KolamCorners() {
  return (
    <>
      <svg className="kc tl" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M1 13V4C1 2 2 1 4 1H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="5" cy="5" r="1.2" fill="currentColor" />
      </svg>
      <svg className="kc tr" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M13 13V4C13 2 12 1 10 1H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="5" r="1.2" fill="currentColor" />
      </svg>
      <svg className="kc bl" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M1 1V10C1 12 2 13 4 13H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="5" cy="9" r="1.2" fill="currentColor" />
      </svg>
      <svg className="kc br" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M13 1V10C13 12 12 13 10 13H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="9" r="1.2" fill="currentColor" />
      </svg>
    </>
  );
}

export function KolamButton({
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: KolamButtonProps) {
  const content = (
    <>
      <KolamCorners />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} className={`btn-kolam ${className}`}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`btn-kolam ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-kolam ${className}`}
    >
      {content}
    </button>
  );
}

/* =========================================================================
   4. Kolam CLI Command Button
   Interactive terminal snippet with 4 animated Kolam corners,
   saffron prompt, and micro SpliceLoader copy feedback.
   ========================================================================= */
interface KolamCliButtonProps {
  command?: string;
  className?: string;
}

export function KolamCliButton({
  command = 'npx @postpipe/splice serve ./openapi.json',
  className = '',
}: KolamCliButtonProps) {
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);

  const handleCopy = () => {
    setCopying(true);
    navigator.clipboard.writeText(command);
    setTimeout(() => {
      setCopying(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }, 280);
  };

  return (
    <div
      onClick={handleCopy}
      className={`btn-kolam-cli ${className}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCopy();
        }
      }}
      title="Click to copy CLI command"
    >
      <KolamCorners />

      {/* Saffron Prompt Symbol */}
      <span className="text-saffron font-bold text-sm shrink-0 select-none">$</span>

      {/* Command String */}
      <span className="text-achromatic-ink font-mono text-xs sm:text-[13px] tracking-tight selection:bg-saffron/20">
        {command}
      </span>

      {/* Status / Badge */}
      <div className="ml-1 shrink-0 inline-flex items-center">
        {copying ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-saffron/10 text-saffron">
            <SpliceLoader size={12} className="w-3 h-3 text-saffron" />
            <span>COPYING...</span>
          </span>
        ) : copied ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold animate-pulse">
            <Check className="w-3 h-3" />
            <span>COPIED!</span>
          </span>
        ) : (
          <span className="text-[10px] bg-achromatic-line/60 dark:bg-achromatic-line/40 px-2 py-0.5 rounded text-achromatic-muted uppercase font-sans tracking-wide">
            Air-gapped QuickJS
          </span>
        )}
      </div>
    </div>
  );
}

