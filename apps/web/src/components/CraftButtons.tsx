'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Plus } from 'lucide-react';

/* =========================================================================
   Vercel Geist Button System
   Preserves legacy exported component names & prop interfaces so every route
   in the app adopts crisp Geist monochrome styling automatically.
   ========================================================================= */

interface LotusButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<any>) => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  target?: string;
  rel?: string;
}

const PRIMARY_BASE =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-achromatic-ink bg-achromatic-ink px-4 h-9 text-[13px] font-medium tracking-[-0.01em] text-achromatic-bg transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

const SECONDARY_BASE =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-achromatic-border bg-achromatic-surface px-4 h-9 text-[13px] font-medium tracking-[-0.01em] text-achromatic-ink transition-all duration-150 hover:border-achromatic-ink/30 hover:bg-achromatic-elevated active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

function resolveCompact(className: string): string {
  if (className.includes('btn-lotus-compact')) {
    return 'h-8 px-3 text-xs';
  }
  return '';
}

export function LotusButton({
  href,
  onClick,
  children = 'Sign up',
  className = '',
  type = 'button',
  disabled = false,
  target,
  rel,
}: LotusButtonProps) {
  const classes = `${PRIMARY_BASE} ${resolveCompact(className)} ${className.replace('btn-lotus-compact', '').trim()}`.trim();

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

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
  children,
  className = '',
  type = 'button',
  disabled = false,
}: ZariButtonProps) {
  const classes = `${PRIMARY_BASE} h-10 px-5 text-sm ${className}`.trim();

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

export function KolamCorners(_props: { isCopied?: boolean }) {
  return null;
}

interface KolamButtonProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function KolamButton({
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: KolamButtonProps) {
  const classes = `${SECONDARY_BASE} h-10 px-5 text-sm ${className}`.trim();

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

interface KolamCliButtonProps {
  command?: string;
  className?: string;
}

export function KolamCliButton({
  command = 'npx @splice-mcp/splice serve ./openapi.json',
  className = '',
}: KolamCliButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(command);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group inline-flex h-10 items-center justify-between gap-3 rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 font-mono text-xs text-achromatic-ink transition-colors hover:border-achromatic-ink/35 hover:bg-achromatic-elevated cursor-pointer ${className}`.trim()}
      title="Click to copy command"
    >
      <span className="flex items-center gap-2 min-w-0">
        <span className="text-achromatic-muted select-none">$</span>
        <span className="truncate">{command}</span>
      </span>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-achromatic-muted group-hover:text-achromatic-ink shrink-0 transition-colors" />
      )}
    </button>
  );
}

export interface BinduMorphButtonProps {
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  active?: boolean;
  target?: string;
  rel?: string;
}

export function BinduMorphButton({
  children,
  onClick,
  className = '',
  href,
  type = 'button',
  active = false,
  target,
  rel,
}: BinduMorphButtonProps) {
  const activeClass = active
    ? 'border-achromatic-ink bg-achromatic-ink text-achromatic-bg hover:opacity-90'
    : 'border-achromatic-border bg-achromatic-surface text-achromatic-ink hover:border-achromatic-ink/35 hover:bg-achromatic-elevated';
  const classes =
    `inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-all duration-150 active:scale-[0.98] cursor-pointer select-none ${activeClass} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

interface CraftActionProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function ChakraWeaveButton({
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: CraftActionProps) {
  const classes = `${PRIMARY_BASE} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

export function MandalaPlusButton({
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: CraftActionProps) {
  const classes = `${PRIMARY_BASE} ${className}`.trim();

  const inner = (
    <>
      <Plus className="w-3.5 h-3.5 shrink-0" />
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}
