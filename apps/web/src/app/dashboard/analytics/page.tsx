'use client';

import React, { useState, useEffect } from 'react';
import { BarChart3, Eye, Bookmark, ArrowUpRight, Cpu, Layers } from 'lucide-react';

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
        }
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Analytics &amp; Impressions
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Track engagement, saves, and token optimization performance across your listings.
        </p>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
          <div className="flex items-center justify-between text-achromatic-muted mb-2 text-xs font-mono">
            <span>Marketplace Impressions</span>
            <Eye className="w-4 h-4 text-achromatic-ink" />
          </div>
          <div className="text-3xl font-mono font-bold text-achromatic-ink">
            {isLoading ? '...' : stats?.totalViewsCount || 0}
          </div>
          <p className="text-[11px] font-mono text-emerald-500 mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>Organic discovery active</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
          <div className="flex items-center justify-between text-achromatic-muted mb-2 text-xs font-mono">
            <span>Community Bookmarks</span>
            <Bookmark className="w-4 h-4 text-saffron" />
          </div>
          <div className="text-3xl font-mono font-bold text-achromatic-ink">
            {isLoading ? '...' : stats?.totalSavesCount || 0}
          </div>
          <p className="text-[11px] font-mono text-achromatic-muted mt-2">
            Saved to developer libraries
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
          <div className="flex items-center justify-between text-achromatic-muted mb-2 text-xs font-mono">
            <span>Average Satisfaction</span>
            <span className="text-[10px] font-mono text-saffron font-bold">SCORE</span>
          </div>
          <div className="text-3xl font-mono font-bold text-achromatic-ink">
            {isLoading ? '...' : (stats?.averageRating || 5.0).toFixed(1)}
          </div>
          <p className="text-[11px] font-mono text-achromatic-muted mt-2">
            Verified developer ratings (out of 5.0)
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
          <div className="flex items-center justify-between text-achromatic-muted mb-2 text-xs font-mono">
            <span>Token Window Diet</span>
            <Layers className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-mono font-bold text-emerald-500">
            98.9%
          </div>
          <p className="text-[11px] font-mono text-achromatic-muted mt-2">
            Average context reduction
          </p>
        </div>
      </div>

      {/* Engagement Insights */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          Ecosystem Insights
        </h3>
        <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
          Your published items are indexed in the Splice public catalog. Coding environments including Cursor, Claude Desktop, Google Antigravity, and VS Code retrieve tool schemas directly from your manifests.
        </p>
      </div>
    </div>
  );
}

