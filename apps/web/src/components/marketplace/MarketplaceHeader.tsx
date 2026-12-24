'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export function MarketplaceHeader({
  totalMcps = 0,
  totalBundles = 0,
}: {
  totalMcps?: number;
  totalBundles?: number;
}) {
  const { isAuthenticated } = useAuth();
  const totalCount = totalMcps > 0 ? totalMcps + totalBundles : totalBundles;

  return (
    <header className="pb-6 border-b border-achromatic-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-achromatic-ink">
              {totalMcps > 0 ? 'MCP Marketplace' : 'CoWork Bundles'}
            </h1>
            <span className="rounded-md border border-achromatic-border bg-achromatic-surface px-2 py-0.5 font-mono text-[11px] tabular-nums text-achromatic-muted">
              {totalCount.toLocaleString()} {totalMcps > 0 ? 'items' : 'bundles'}
            </span>
          </div>

          <p className="mt-1.5 max-w-xl text-sm text-achromatic-muted leading-relaxed">
            {totalMcps > 0
              ? 'Published MCP servers and multi-tool bundles ready for Cursor, Claude, and VS Code.'
              : 'Multi-tool CoWork bundles compiled for Cursor, Claude, Antigravity, and VS Code.'}
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          {totalMcps > 0 && (
            <Link
              href={isAuthenticated ? '/dashboard/mcps/new' : '/login?redirect=/dashboard/mcps/new'}
              className="inline-flex h-8 items-center justify-center rounded-md border border-achromatic-border bg-achromatic-surface px-3 text-xs font-medium text-achromatic-ink transition-colors hover:bg-achromatic-elevated"
            >
              Submit MCP
            </Link>
          )}
          <Link
            href={
              isAuthenticated
                ? '/dashboard/bundles/new'
                : '/login?redirect=/dashboard/bundles/new'
            }
            className="inline-flex h-8 items-center justify-center rounded-md bg-achromatic-ink px-3.5 text-xs font-medium text-achromatic-bg transition-opacity hover:opacity-90"
          >
            Create Bundle
          </Link>
        </div>
      </div>
    </header>
  );
}
