'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Bookmark } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';

export default function RecentlyViewedPage() {
  const [recentItems, setRecentItems] = useState<any[]>([]);

  useEffect(() => {
    // Load recently viewed items from localStorage
    try {
      const stored = localStorage.getItem('splice_recently_viewed');
      if (stored) {
        setRecentItems(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to parse recent items:', e);
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Recently Viewed
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Quickly re-visit MCP specifications and Splice Bundles you recently inspected.
        </p>
      </div>

      {recentItems.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <Clock className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">No recently viewed items yet.</p>
          <Link
            href="/cowork"
            className="text-xs font-mono text-saffron underline hover:no-underline font-semibold"
          >
            Explore the CoWork marketplace
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentItems.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                  {getMcpIcon(item.slug || 'mcp', 'w-4 h-4')}
                </div>
                <div className="min-w-0">
                  <Link
                    href={item.url || `/cowork/mcp/${item.slug}`}
                    className="font-mono text-xs font-bold text-achromatic-ink hover:text-saffron truncate block"
                  >
                    {item.name || item.title || 'MCP Server'}
                  </Link>
                  <span className="text-[10px] font-mono text-achromatic-muted">
                    {item.category || 'Developer Tools'}
                  </span>
                </div>
              </div>

              <Link
                href={item.url || `/cowork/mcp/${item.slug}`}
                className="p-1.5 text-achromatic-muted hover:text-achromatic-ink"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

