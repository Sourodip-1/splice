'use client';

import React from 'react';
import { Shield, Lock, Key, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function PrivacyPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Privacy &amp; Security
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Zero-trust credential policies and catalog metadata isolation.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-sm font-bold">
          <Shield className="w-4 h-4" />
          <span>Zero Secret Exposure Guarantee</span>
        </div>
        <p className="font-sans text-xs text-achromatic-ink leading-relaxed">
          Splice strictly separates public MCP catalog metadata from private runtime execution tokens. Your API keys, database connection strings, and OAuth tokens are never uploaded or stored in the public marketplace.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          Security Controls
        </h3>

        <div className="space-y-3 text-xs font-mono">
          <div className="flex items-center justify-between p-3 rounded-xl border border-achromatic-border bg-achromatic-bg">
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-achromatic-ink" />
              <div>
                <span className="font-bold text-achromatic-ink block">QuickJS Memory Isolation</span>
                <span className="text-[10px] text-achromatic-muted">Bundles execute inside sandboxed WebAssembly isolates.</span>
              </div>
            </div>
            <span className="text-emerald-500 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Enforced
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl border border-achromatic-border bg-achromatic-bg">
            <div className="flex items-center gap-3">
              <Key className="w-4 h-4 text-achromatic-ink" />
              <div>
                <span className="font-bold text-achromatic-ink block">Local Environment Injection</span>
                <span className="text-[10px] text-achromatic-muted">Environment variables are passed at client runtime only.</span>
              </div>
            </div>
            <span className="text-emerald-500 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

