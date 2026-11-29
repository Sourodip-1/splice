'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FileEdit, Plus, Cpu, Layers, ExternalLink } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';

export default function DraftsPage() {
  const [draftMcps, setDraftMcps] = useState<any[]>([]);
  const [draftBundles, setDraftBundles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDrafts() {
      setIsLoading(true);
      try {
        const [mcpsRes, bundlesRes] = await Promise.all([
          fetch('/api/dashboard/mcps'),
          fetch('/api/dashboard/bundles'),
        ]);
        if (mcpsRes.ok) {
          const data = await mcpsRes.json();
          setDraftMcps((data.mcps || []).filter((m: any) => m.isDraft));
        }
        if (bundlesRes.ok) {
          const data = await bundlesRes.json();
          setDraftBundles((data.bundles || []).filter((b: any) => b.isDraft));
        }
      } catch (err) {
        console.error('Failed to load drafts:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadDrafts();
  }, []);

  const totalDrafts = draftMcps.length + draftBundles.length;

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Unpublished Drafts
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Work-in-progress MCP server submissions and Splice Bundles saved prior to publishing.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading drafts...</p>
        </div>
      ) : totalDrafts === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <FileEdit className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">You have no unpublished drafts.</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/dashboard/mcps/new"
              className="text-xs font-mono text-saffron underline hover:no-underline font-semibold"
            >
              Draft an MCP
            </Link>
            <span className="text-achromatic-border">•</span>
            <Link
              href="/dashboard/bundles/new"
              className="text-xs font-mono text-saffron underline hover:no-underline font-semibold"
            >
              Draft a Bundle
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {draftMcps.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                  {getMcpIcon(m.slug, 'w-4 h-4')}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-achromatic-ink truncate">
                      {m.name}
                    </span>
                    <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 rounded">
                      Draft MCP
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-achromatic-muted truncate mt-0.5">
                    {m.shortDescription}
                  </p>
                </div>
              </div>

              <Link
                href={`/dashboard/mcps/new?edit=${m.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-achromatic-border text-xs font-mono text-achromatic-ink hover:border-achromatic-ink transition"
              >
                <span>Continue Editing</span>
              </Link>
            </div>
          ))}

          {draftBundles.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl border border-saffron/30 bg-saffron/10 flex items-center justify-center shrink-0 text-saffron">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-achromatic-ink truncate">
                      {b.title}
                    </span>
                    <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 rounded">
                      Draft Bundle
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-achromatic-muted truncate mt-0.5">
                    {b.shortDescription}
                  </p>
                </div>
              </div>

              <Link
                href={`/dashboard/bundles/new?edit=${b.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-achromatic-border text-xs font-mono text-achromatic-ink hover:border-achromatic-ink transition"
              >
                <span>Continue Editing</span>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

