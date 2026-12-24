'use client';

import React from 'react';
import Link from 'next/link';

export interface ZariGrainySilkPillProps {
  label?: string;
  avatarUrl?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Clean Vercel Geist account navigation pill (preserves ZariGrainySilkPill export).
 */
export function ZariGrainySilkPill({
  label = 'Dashboard',
  avatarUrl = '/splice-tab.png',
  href,
  onClick,
  className = '',
}: ZariGrainySilkPillProps) {
  const baseClasses = `inline-flex h-9 items-center gap-2 rounded-full border border-achromatic-border bg-achromatic-surface pl-1.5 pr-3.5 text-[13px] font-medium tracking-[-0.01em] text-achromatic-ink transition-colors duration-150 hover:border-achromatic-ink/30 hover:bg-achromatic-elevated active:scale-[0.98] cursor-pointer select-none ${className}`;

  const innerContent = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarUrl || '/splice-tab.png'}
        alt={label}
        className="h-6 w-6 rounded-full object-cover border border-achromatic-border shrink-0"
      />
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      {innerContent}
    </button>
  );
}

export default ZariGrainySilkPill;
