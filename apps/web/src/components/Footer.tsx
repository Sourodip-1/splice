'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  NeonScriptPartners,
  type NeonScriptBrand,
} from '@/components/ui/neon-script-partners';

const SPLICE_BRANDS: NeonScriptBrand[] = [
  { name: 'Cursor', extraClass: 'font-sans text-[17px] font-semibold tracking-[-0.02em]' },
  { name: 'Claude', extraClass: 'font-serif text-[20px] tracking-[0.01em]' },
  { name: 'VS Code', extraClass: 'font-sans text-[15px] font-medium tracking-[0.02em]' },
  { name: 'STRIPE', extraClass: 'font-sans text-[15px] font-bold tracking-[0.14em]' },
  { name: 'GitHub', extraClass: 'font-sans text-[16px] font-semibold tracking-[-0.02em]' },
  { name: 'NEON', extraClass: 'font-mono text-[14px] font-semibold tracking-[0.16em]' },
  { name: 'Linear', extraClass: 'font-sans text-[16px] font-medium tracking-[-0.01em]' },
];

const PRODUCT_LINKS = [
  { label: 'UI powered by', name: 'kiloUI.dev', href: 'https://kiloui.dev' },
  { label: 'Main Org', name: 'postpipe.in', href: 'https://postpipe.in' },
  {
    label: 'Agent Memory Management',
    name: 'kontext.postpipe.in',
    href: 'https://kontext.postpipe.in',
  },
];

const FOOTER_LINKS = [
  { label: 'MCP Store', href: '/store' },
  { label: 'CoWork', href: '/cowork' },
  { label: 'Docs', href: '/docs' },
  { label: 'GitHub', href: 'https://github.com/postpipe', external: true },
  { label: 'npm', href: 'https://www.npmjs.com/package/@splice-mcp/splice', external: true },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export function Footer() {
  const pathname = usePathname();
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sync = () => setIsDarkTheme(document.documentElement.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  const cliCmd = 'npx @splice-mcp/splice add stripe';

  const handleCopy = () => {
    navigator.clipboard?.writeText(cliCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <NeonScriptPartners
      as="footer"
      theme={isDarkTheme ? 'obsidian' : 'paper'}
      accentColor="#0070F3"
      headingLines={['BUILT FOR', 'EVERY AGENT']}
      description="Compile any API or MCP server into 3 sandboxed Code Mode tools under 380 tokens. Works with Cursor, Claude, VS Code, and Windsurf."
      brands={SPLICE_BRANDS}
      compact={true}
      footerSlot={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-achromatic-border pb-4 font-mono text-[11px]">
            {PRODUCT_LINKS.map((item) => (
              <div key={item.href} className="inline-flex items-center gap-1.5">
                <span className="text-achromatic-muted">{item.label}</span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-achromatic-ink hover:underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3 w-3 text-achromatic-muted" />
                </a>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-achromatic-muted">
            {FOOTER_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-achromatic-ink"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-achromatic-ink"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="group inline-flex h-8 items-center gap-2 rounded-md border border-achromatic-border bg-achromatic-surface px-2.5 font-mono text-[11px] text-achromatic-ink transition-colors hover:border-achromatic-ink/30 cursor-pointer"
              title="Copy CLI command"
            >
              <span className="text-achromatic-muted">$</span>
              <span>{cliCmd}</span>
              {copied ? (
                <Check className="h-3 w-3 text-emerald-500" />
              ) : (
                <Copy className="h-3 w-3 text-achromatic-muted group-hover:text-achromatic-ink transition-colors" />
              )}
            </button>

            <span className="font-mono text-[11px] text-achromatic-muted">
              © {new Date().getFullYear()} Postpipe
            </span>
          </div>
        </div>
        </div>
      }
    />
  );
}
