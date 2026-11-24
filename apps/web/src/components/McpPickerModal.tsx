'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getMcpIcon } from './svg/McpBrandIcons';

interface CatalogItem {
  slug: string;
  title: string;
  type: 'splice' | 'community';
  tokens: number;
  description: string;
}

const POPULAR_SLUGS = [
  'github',
  'stripe',
  'slack',
  'postgres',
  'neon',
  'docker',
  'supabase',
  'linear',
  'resend',
  '1password',
  'gitlab',
  'ably',
  'notion',
  'sentry',
  'twilio',
  'httpbin',
];

export function McpPickerModal({
  isOpen,
  onClose,
  activeSlugs,
  onAddStrand,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeSlugs: string[];
  onAddStrand: (slug: string) => void;
}) {
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState('');

  // Lock background scroll (standard DOM & Lenis) while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.stop();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Fetch catalog if not loaded yet
    if (catalog.length === 0) {
      setIsLoading(true);
      fetch('/api/cowork/catalog')
        .then((res) => res.json())
        .then((data) => {
          if (data.items) setCatalog(data.items);
        })
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      if (lenis) {
        lenis.start();
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, catalog.length]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seen = new Set<string>();
    const uniqueCatalog = catalog.filter((item) => {
      if (seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    });

    if (!q) {
      // Prioritize popular items when query is empty
      const popular = uniqueCatalog.filter((item) => POPULAR_SLUGS.includes(item.slug));
      const rest = uniqueCatalog.filter((item) => !POPULAR_SLUGS.includes(item.slug)).slice(0, 40);
      return [...popular, ...rest];
    }
    return uniqueCatalog
      .filter(
        (item) =>
          item.slug.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
      .slice(0, 50);
  }, [catalog, query]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/90 select-none overscroll-none"
        data-lenis-prevent="true"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 8 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-achromatic-border bg-achromatic-surface text-achromatic-ink shadow-2xl overflow-hidden overscroll-contain"
          data-lenis-prevent="true"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-achromatic-border">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
              <h3 className="font-editorial text-lg text-achromatic-ink font-normal">
                Add MCP from Store
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-achromatic-muted hover:text-achromatic-ink hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="p-4 border-b border-achromatic-border bg-achromatic-bg/50">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-achromatic-muted pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                placeholder="Search 1,028+ MCPs (e.g. GitHub, Stripe, Postgres, Linear, Docker)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm font-mono border border-achromatic-border bg-achromatic-surface text-achromatic-ink rounded-xl focus:outline-none focus:border-saffron transition"
              />
            </div>
          </div>

          {/* MCP Results List */}
          <div
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-2 max-h-[50vh]"
          >
            {isLoading ? (
              <div className="py-12 text-center text-xs font-mono text-achromatic-muted">
                Loading MCP catalog...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-12 text-center text-xs font-mono text-achromatic-muted">
                No MCP servers found matching &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filteredItems.map((mcp) => {
                const isAdded = activeSlugs.includes(mcp.slug);
                return (
                  <div
                    key={`${mcp.type}-${mcp.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl border border-achromatic-border bg-achromatic-bg/40 hover:bg-achromatic-surface hover:border-achromatic-ink/40 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0 pr-3">
                      <div className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-achromatic-border flex items-center justify-center shrink-0">
                        {getMcpIcon(mcp.slug, 'w-4 h-4 text-achromatic-ink')}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-sans font-medium text-xs sm:text-sm text-achromatic-ink truncate">
                            {mcp.title}
                          </span>
                          <span className="font-mono text-[10px] text-achromatic-muted truncate">
                            @{mcp.slug}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-achromatic-muted truncate mt-0.5">
                          {mcp.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!isAdded) {
                          onAddStrand(mcp.slug);
                        }
                      }}
                      disabled={isAdded}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer shrink-0 ${
                        isAdded
                          ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-default'
                          : 'border border-achromatic-border bg-achromatic-surface text-achromatic-ink hover:border-saffron hover:text-saffron'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer note */}
          <div className="px-6 py-3 border-t border-achromatic-border bg-achromatic-bg/50 flex items-center justify-between text-[11px] font-mono text-achromatic-muted">
            <span>Choose any combination of MCPs to braid into your CoWork agent bundle.</span>
            <button
              type="button"
              onClick={onClose}
              className="text-achromatic-ink hover:text-saffron transition font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
