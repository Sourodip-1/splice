'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Plus, RotateCcw } from 'lucide-react';

interface MarketplaceEmptyStateProps {
  query?: string;
  category?: string;
  onReset?: () => void;
}

export function MarketplaceEmptyState({
  query,
  category,
  onReset,
}: MarketplaceEmptyStateProps) {
  return (
    <div className="text-center py-16 px-4 border border-dashed border-achromatic-border rounded-2xl bg-achromatic-surface/50 max-w-2xl mx-auto my-8">
      <div className="w-12 h-12 rounded-2xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center mx-auto mb-4 text-achromatic-muted">
        <Search className="w-6 h-6" />
      </div>

      <h3 className="font-editorial text-2xl font-normal text-achromatic-ink tracking-tight mb-2">
        No MCPs or Bundles found
      </h3>

      <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-md mx-auto mb-6 leading-relaxed">
        {query ? (
          <>
            No items matched your search query <strong className="text-achromatic-ink font-mono">&ldquo;{query}&rdquo;</strong>.
            Try adjusting your keywords or clearing category filters.
          </>
        ) : category ? (
          <>
            No items currently listed under the <strong className="text-achromatic-ink font-mono">&ldquo;{category}&rdquo;</strong> category.
            Be the first to publish one!
          </>
        ) : (
          <>No items match your active filters.</>
        )}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}

        <Link
          href="/dashboard/mcps/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-saffron/40 bg-saffron text-white hover:bg-saffron/90 text-xs font-mono transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Submit an MCP</span>
        </Link>
      </div>
    </div>
  );
}

