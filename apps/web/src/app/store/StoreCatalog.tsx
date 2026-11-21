'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Search, Zap, Filter } from 'lucide-react';
import { SpliceBundle } from '@postpipe/splice-core';

const LOGO_MAP: Record<string, string> = {
  stripe: '💳',
  github: '🐙',
  slack: '💬',
  resend: '📧',
  httpbin: '⚡',
  spotify: '🎵',
  digitalocean: '🌊',
  gitlab: '🦊',
  sendgrid: '📬',
  box: '📦',
  bitbucket: '🪣',
  netlify: '🌐',
  postman: '🚀',
  twilio: '📞',
  zoom: '📹',
  vimeo: '🎬',
  docker: '🐳',
  asana: '📋',
  ably: '📡',
  adyen: '💎',
  '1password': '🔐',
};

export default function StoreCatalog({ bundles }: { bundles: SpliceBundle[] }) {
  const [search, setSearch] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = bundles.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.name.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q) ||
      (b.description && b.description.toLowerCase().includes(q))
    );
  });

  const handleCopyCli = (name: string) => {
    navigator.clipboard.writeText(`npx @postpipe/splice serve ${name}`);
    setCopiedSlug(name);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div>
      {/* Search Bar & Stats */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 40+ APIs by brand, method, or keyword..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 pl-10 pr-4 py-2.5 text-xs text-white focus:border-indigo-500 focus:outline-none placeholder:text-slate-500"
          />
        </div>

        <div className="text-xs text-slate-400 font-mono self-end sm:self-center">
          Showing <strong className="text-white">{filtered.length}</strong> of{' '}
          <strong className="text-indigo-400">{bundles.length}</strong> Cloudflare Code Mode MCPs
        </div>
      </div>

      {/* Grid of Splices */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((bundle) => {
          const logo = LOGO_MAP[bundle.name] || '📦';
          const isCopied = copiedSlug === bundle.name;

          return (
            <div
              key={bundle.name}
              className="glow-card rounded-2xl p-6 flex flex-col justify-between transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">{logo}</span>
                    <div>
                      <h2 className="font-bold text-white text-base leading-tight">{bundle.title}</h2>
                      <span className="text-xs text-slate-400 font-mono">/{bundle.name}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {bundle.metrics.reductionPercent}%
                  </span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed min-h-[32px]">
                  {bundle.description || `Autonomously compiled Splice Code Mode MCP for ${bundle.title}.`}
                </p>

                {/* Metrics Badges */}
                <div className="mt-4 grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Endpoints</span>
                    <strong className="text-white font-mono">{bundle.endpoints.length}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Schema Tokens</span>
                    <strong className="text-emerald-400 font-mono">{bundle.metrics.spliceMcpTokens}</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleCopyCli(bundle.name)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-mono transition"
                  title="Copy local run command"
                >
                  {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{isCopied ? 'Copied CLI' : 'CLI'}</span>
                </button>

                <Link
                  href={`/playground?splice=${bundle.name}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
                >
                  <span>Test Sandbox</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
