'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cpu, Plus, Trash2, ExternalLink, Bookmark, Search, AlertCircle, Pencil } from 'lucide-react';
import { McpLogo } from '@/components/marketplace/McpLogo';
import { SpliceLoader } from '@/components/SpliceLoader';
import { MandalaPlusButton } from '@/components/CraftButtons';
import type { DbMarketplaceMcp } from '@splice-mcp/store';

export default function MyMcpsPage() {
  const [mcps, setMcps] = useState<DbMarketplaceMcp[]>([]);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<DbMarketplaceMcp | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadMcps = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard/mcps');
      if (res.ok) {
        const data = await res.json();
        setMcps(data.mcps || []);
      }
    } catch (err) {
      console.error('Failed to load user mcps:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMcps();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/marketplace/mcps/${deleteTarget.slug}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setMcps((prev) => prev.filter((m) => m.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        alert('Failed to delete MCP');
      }
    } catch {
      alert('Error deleting MCP');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = mcps.filter((m) => {
    if (filter === 'published' && m.isDraft) return false;
    if (filter === 'draft' && !m.isDraft) return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.slug.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
            My MCP Servers
          </h1>
          <p className="font-sans text-xs text-achromatic-muted mt-1">
            Manage your submitted Model Context Protocol specifications and server manifests.
          </p>
        </div>

        <div className="self-start sm:self-auto">
          <MandalaPlusButton href="/dashboard/mcps/new">
            Submit New MCP
          </MandalaPlusButton>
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
              {f} ({mcps.filter((m) => f === 'all' ? true : f === 'published' ? !m.isDraft : m.isDraft).length})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-achromatic-muted pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>
      </div>

      {/* MCP Table / List */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading your MCP servers...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <Cpu className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">No MCP servers match your active filters.</p>
          <Link
            href="/dashboard/mcps/new"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-saffron underline hover:no-underline font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Submit a new MCP specification</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((mcp) => (
            <div
              key={mcp.id}
              className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                  <McpLogo
                    logoUrl={mcp.logoUrl}
                    slug={mcp.slug}
                    name={mcp.name}
                    className="w-5 h-5"
                    iconClassName="w-5 h-5"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/cowork/mcp/${mcp.slug}`}
                      className="font-mono text-sm font-bold text-achromatic-ink hover:text-saffron truncate"
                    >
                      {mcp.name}
                    </Link>
                    <span className="text-[10px] font-mono text-achromatic-muted border border-achromatic-border px-1.5 rounded">
                      v{mcp.version || '1.0.0'}
                    </span>
                    {mcp.isDraft ? (
                      <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.2 rounded font-medium">
                        Draft
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-1.5 py-0.2 rounded font-medium">
                        Live Public
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-xs text-achromatic-muted truncate max-w-md mt-0.5">
                    {mcp.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 text-xs font-mono shrink-0">
                <div className="flex items-center gap-3 text-achromatic-muted text-[11px]">
                  <span className="flex items-center gap-1">
                    <Bookmark className="w-3 h-3" /> {mcp.savesCount || 0}
                  </span>
                  <span>{mcp.ratingCount > 0 ? `${Number(mcp.ratingAvg).toFixed(1)} / 5` : 'Unrated'}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/mcps/${mcp.slug}/edit`}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-saffron hover:border-saffron/40 hover:bg-achromatic-bg transition"
                    title="Edit MCP"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/cowork/mcp/${mcp.slug}`}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition"
                    title="View public listing"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(mcp)}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-red-500 hover:bg-achromatic-bg transition cursor-pointer"
                    title="Delete MCP"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-achromatic-border bg-achromatic-surface p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-red-500 font-mono text-sm font-bold">
              <AlertCircle className="w-4 h-4" />
              <span>Delete MCP Server</span>
            </div>
            <p className="font-sans text-xs text-achromatic-ink leading-relaxed">
              Are you sure you want to delete <strong className="font-mono">{deleteTarget.name}</strong>? This action cannot be undone and will remove the public listing.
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

