'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Layers, Plus, Trash2, ExternalLink, Bookmark, Search, Terminal, Check, AlertCircle, GitFork, Pencil } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';
import { ChakraWeaveButton } from '@/components/CraftButtons';
import type { DbMarketplaceBundle } from '@postpipe/splice-store';

export default function MyBundlesPage() {
  const [bundles, setBundles] = useState<DbMarketplaceBundle[]>([]);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<DbMarketplaceBundle | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadBundles = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard/bundles');
      if (res.ok) {
        const data = await res.json();
        setBundles(data.bundles || []);
      }
    } catch (err) {
      console.error('Failed to load user bundles:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBundles();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/marketplace/bundles/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setBundles((prev) => prev.filter((b) => b.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        alert('Failed to delete bundle');
      }
    } catch {
      alert('Error deleting bundle');
    } finally {
      setIsDeleting(false);
    }
  };

  const copyCli = (b: DbMarketplaceBundle) => {
    navigator.clipboard.writeText(`npx @postpipe/splice run ${b.slug || b.id}`);
    setCopiedId(b.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = bundles.filter((b) => {
    if (filter === 'published' && b.isDraft) return false;
    if (filter === 'draft' && !b.isDraft) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
            My Splice Bundles
          </h1>
          <p className="font-sans text-xs text-achromatic-muted mt-1">
            Multi-tool meta-servers braided together into sub-1.5k token Code Mode packages.
          </p>
        </div>

        <div className="self-start sm:self-auto">
          <ChakraWeaveButton href="/dashboard/bundles/new">
            Create Bundle
          </ChakraWeaveButton>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['all', 'published', 'draft'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition cursor-pointer border ${
                filter === f
                  ? 'bg-achromatic-ink text-achromatic-bg border-achromatic-ink font-semibold'
                  : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
              }`}
            >
              {f} ({bundles.filter((b) => f === 'all' ? true : f === 'published' ? !b.isDraft : b.isDraft).length})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-achromatic-muted pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>
      </div>

      {/* Bundles List */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading your Splice Bundles...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <Layers className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">No bundles match your active filters.</p>
          <Link
            href="/dashboard/bundles/new"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-saffron underline hover:no-underline font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create a new bundle with Splice Loom</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((bundle) => {
            const mcpsList = Array.isArray(bundle.mcps) ? bundle.mcps : [];
            return (
              <div
                key={bundle.id}
                className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl border border-saffron/30 bg-saffron/10 flex items-center justify-center shrink-0 text-saffron">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/cowork/bundle/${bundle.id}`}
                        className="font-mono text-sm font-bold text-achromatic-ink hover:text-saffron truncate"
                      >
                        {bundle.title}
                      </Link>
                      <span className="text-[10px] font-mono text-achromatic-muted border border-achromatic-border px-1.5 rounded">
                        v{bundle.version || '1.0.0'}
                      </span>
                      {bundle.isDraft ? (
                        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.2 rounded font-medium">
                          Draft
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-1.5 py-0.2 rounded font-medium">
                          Live Public
                        </span>
                      )}
                      {bundle.forkedFromId && (
                        <span className="flex items-center gap-0.5 text-[10px] font-mono text-achromatic-muted border border-achromatic-border px-1 rounded">
                          <GitFork className="w-2.5 h-2.5" /> forked
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      {mcpsList.map((mcpSlug) => (
                        <span
                          key={mcpSlug}
                          className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded border border-achromatic-border bg-achromatic-bg text-[10px] font-mono text-achromatic-ink"
                        >
                          {getMcpIcon(mcpSlug, 'w-2.5 h-2.5')}
                          <span>{mcpSlug}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-mono shrink-0">
                  <button
                    type="button"
                    onClick={() => copyCli(bundle)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
                  >
                    {copiedId === bundle.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500">Copied</span>
                      </>
                    ) : (
                      <>
                        <Terminal className="w-3.5 h-3.5 text-saffron" />
                        <span>Run</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/dashboard/bundles/${bundle.id}/edit`}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-saffron hover:border-saffron/40 hover:bg-achromatic-bg transition"
                    title="Edit bundle"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/cowork/bundle/${bundle.id}`}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition"
                    title="View public listing"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(bundle)}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-red-500 hover:bg-achromatic-bg transition cursor-pointer"
                    title="Delete Bundle"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-achromatic-border bg-achromatic-surface p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-red-500 font-mono text-sm font-bold">
              <AlertCircle className="w-4 h-4" />
              <span>Delete Splice Bundle</span>
            </div>
            <p className="font-sans text-xs text-achromatic-ink leading-relaxed">
              Are you sure you want to delete <strong className="font-mono">{deleteTarget.title}</strong>? This action will remove the bundle from the catalog.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-achromatic-border">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-mono font-medium hover:bg-red-700 transition cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

