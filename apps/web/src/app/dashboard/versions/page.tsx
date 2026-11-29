'use client';

import React, { useState, useEffect } from 'react';
import { History, Cpu, Layers } from 'lucide-react';
import { SpliceLoader } from '@/components/SpliceLoader';

export default function VersionHistoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadVersions() {
      setIsLoading(true);
      try {
        const [mcpsRes, bundlesRes] = await Promise.all([
          fetch('/api/dashboard/mcps'),
          fetch('/api/dashboard/bundles'),
        ]);
        const all: any[] = [];
        if (mcpsRes.ok) {
          const data = await mcpsRes.json();
          all.push(...(data.mcps || []).map((m: any) => ({ ...m, type: 'mcp' })));
        }
        if (bundlesRes.ok) {
          const data = await bundlesRes.json();
          all.push(...(data.bundles || []).map((b: any) => ({ ...b, type: 'bundle' })));
        }
        setItems(all);
      } catch (err) {
        console.error('Failed to load version history:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadVersions();
  }, []);

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Version History &amp; Releases
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Review version increments, changelogs, and immutable submission history.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading version history...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border">
          <History className="w-8 h-8 mx-auto text-achromatic-muted mb-2" />
          <p className="font-mono text-xs text-achromatic-muted">No versions recorded yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={`${item.type}-${item.id}`}
              className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-achromatic-ink">
                    {item.name || item.title}
                  </span>
                  <span className="text-[10px] font-mono text-saffron bg-saffron/10 px-1.5 rounded">
                    v{item.version || '1.0.0'}
                  </span>
                  <span className="text-[10px] font-mono text-achromatic-muted border border-achromatic-border px-1 rounded uppercase">
                    {item.type}
                  </span>
                </div>
                <p className="font-sans text-xs text-achromatic-muted mt-1">
                  {item.changelog || 'Initial release.'}
                </p>
              </div>

              <div className="text-[10px] font-mono text-achromatic-muted">
                {new Date(item.updatedAt || item.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

