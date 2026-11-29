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

// ZariGrainySilkPill.tsx — Zari Grainy Silk Pill (Ivory Light · Obsidian Dark · Splice Terracotta)
export function ZariGrainySilkPill({
  label = 'Dashboard',
  avatarUrl = '/splice-tab.png',
  href,
  onClick,
  className = '',
}: ZariGrainySilkPillProps) {
  const baseClasses = `group relative inline-flex h-[38px] items-center gap-2 rounded-full border border-[#E5DFD5] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#111111] pl-[7px] pr-3.5 text-[13px] font-medium tracking-[-0.01em] text-[#141413] dark:text-[#F5F5F5] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(234,88,12,0.5)] dark:hover:border-[rgba(234,88,12,0.42)] hover:bg-[#F5F3EE] dark:hover:bg-[#161618] active:scale-[0.97] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] cursor-pointer shadow-xs select-none ${className}`;

  const innerContent = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarUrl || '/splice-tab.png'}
        alt="User"
        className="h-6 w-6 rounded-full object-cover border border-black/10 dark:border-[#343438] shrink-0"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src = '/splice-tab.png';
        }}
      />
      <span className="truncate">{label}</span>
      <svg
        className="h-3 w-3 shrink-0 text-[#8C887B] dark:text-[#71717A] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#EA580C]"
        viewBox="0 0 14 14"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M7 0.5L8.6 5.4L13.5 7L8.6 8.6L7 13.5L5.4 8.6L0.5 7L5.4 5.4L7 0.5Z" />
      </svg>
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses} title={`Open ${label}`}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses} title={label}>
      {innerContent}
    </button>
  );
}

export default ZariGrainySilkPill;

