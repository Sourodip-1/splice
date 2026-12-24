'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, Cpu, Layers, Trash2, ExternalLink, Search } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';

interface SavedItem {
  id: string;
  itemType: 'mcp' | 'bundle';
  itemId: string;
  savedAt: string;
  item: any;
}

export default function SavedItemsPage() {
  const [items, setItems] = useState<SavedItem[]>([]);
  const [tab, setTab] = useState<'all' | 'mcp' | 'bundle'>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const loadSaved = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard/saved');
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      }
    } catch (err) {
      console.error('Failed to load saved items:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleRemove = async (itemType: string, itemId: string) => {
    try {
      const res = await fetch('/api/marketplace/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType, itemId }),
      });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => !(i.itemType === itemType && i.itemId === itemId)));
      }
    } catch (err) {
      console.error('Failed to remove saved item:', err);
    }
  };

  const filtered = items.filter((i) => {
    if (tab !== 'all' && i.itemType !== tab) return false;
    const name = i.item?.name || i.item?.title || '';
    if (search && !name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
            Saved Items
          </h1>
          <p className="font-sans text-xs text-achromatic-muted mt-1">
            Your personal library of bookmarked MCP servers and Splice Bundles.
          </p>
        </div>

        <Link
          href="/cowork"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition"
        >
          <span>Discover More in CoWork</span>
        </Link>
      </div>

      {/* Tabs and Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {[
            { id: 'all' as const, label: 'All Saved' },
            { id: 'mcp' as const, label: 'MCPs' },
            { id: 'bundle' as const, label: 'Bundles' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer border ${
                tab === t.id
                  ? 'bg-achromatic-ink text-achromatic-bg border-achromatic-ink font-semibold'
                  : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
              }`}
            >
              {t.label} ({items.filter((i) => t.id === 'all' ? true : i.itemType === t.id).length})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-achromatic-muted pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading saved items...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <Bookmark className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">No saved items found.</p>
          <Link
            href="/cowork"
            className="text-xs font-mono text-saffron underline hover:no-underline font-semibold"
          >
            Browse the CoWork marketplace to save items
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry) => {
            const item = entry.item || {};
            const isMcp = entry.itemType === 'mcp';
            const title = item.name || item.title || 'Untitled';
            const linkHref = isMcp ? `/cowork/mcp/${item.slug || item.id}` : `/cowork/bundle/${item.slug || item.id}`;

            return (
              <div
                key={entry.id}
                className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                    {isMcp ? (
                      getMcpIcon(item.slug, 'w-5 h-5')
                    ) : (
                      <Layers className="w-5 h-5 text-saffron" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={linkHref}
                        className="font-mono text-xs font-bold text-achromatic-ink hover:text-saffron truncate"
                      >
                        {title}
                      </Link>
                      <span className="text-[10px] font-mono text-achromatic-muted border border-achromatic-border px-1.5 rounded uppercase">
                        {entry.itemType}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-achromatic-muted line-clamp-2 mt-0.5">
                      {item.shortDescription || item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <Link
                    href={linkHref}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition"
                    title="View item"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleRemove(entry.itemType, entry.itemId)}
                    className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-red-500 hover:bg-achromatic-bg transition cursor-pointer"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

