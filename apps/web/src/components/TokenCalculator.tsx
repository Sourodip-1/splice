'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Copy, Flame, Layers, ShieldCheck, Zap } from 'lucide-react';

interface Preset {
  name: string;
  endpoints: number;
  nativeTokens: number;
  spliceTokens: number;
  savings: string;
}

const PRESETS: Record<string, Preset> = {
  stripe: { name: 'Stripe API', endpoints: 612, nativeTokens: 367200, spliceTokens: 380, savings: '99.9%' },
  github: { name: 'GitHub v3', endpoints: 845, nativeTokens: 507000, spliceTokens: 380, savings: '99.9%' },
  slack: { name: 'Slack Web API', endpoints: 174, nativeTokens: 104400, spliceTokens: 380, savings: '99.6%' },
  twilio: { name: 'Twilio API', endpoints: 320, nativeTokens: 160000, spliceTokens: 380, savings: '99.8%' },
  custom: { name: 'Your Custom API', endpoints: 45, nativeTokens: 22500, spliceTokens: 380, savings: '98.3%' },
};

export default function TokenCalculator() {
  const [selectedKey, setSelectedKey] = useState<string>('stripe');
  const [customEndpoints, setCustomEndpoints] = useState<number>(45);
  const [copied, setCopied] = useState<boolean>(false);

  const active = selectedKey === 'custom'
    ? {
        name: 'Custom OpenAPI Spec',
        endpoints: customEndpoints,
        nativeTokens: customEndpoints * 500,
        spliceTokens: 380,
        savings: `${(((customEndpoints * 500 - 380) / (customEndpoints * 500)) * 100).toFixed(1)}%`,
      }
    : PRESETS[selectedKey];

  const handleCopy = () => {
    const config = {
      mcpServers: {
        [selectedKey]: {
          url: `https://splice.postpipe.in/api/mcp/${selectedKey}`,
        },
      },
    };
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-2xl border border-indigo-500/30 bg-[#0e111a] p-6 sm:p-8 shadow-2xl shadow-indigo-500/10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
            <Sparkles className="h-4 w-4" />
            <span>Interactive Token Diet Calculator</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">See your context window savings</h3>
        </div>

        {/* Preset Selector */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESETS).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setSelectedKey(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedKey === key
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {selectedKey === 'custom' && (
        <div className="mt-5 p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <label className="text-sm font-medium text-slate-300">
            Number of API Endpoints in your Spec:
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="5"
              max="500"
              value={customEndpoints}
              onChange={(e) => setCustomEndpoints(parseInt(e.target.value, 10))}
              className="w-48 accent-indigo-500"
            />
            <span className="font-mono text-indigo-400 font-bold text-sm w-12 text-right">
              {customEndpoints}
            </span>
          </div>
        </div>
      )}

      {/* Comparison Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Traditional MCP Card */}
        <div className="rounded-xl border border-red-500/20 bg-red-950/10 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-red-400 uppercase tracking-wider">
              <span>Traditional MCP</span>
              <Flame className="h-4 w-4 text-red-400" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Dumps full JSON schemas into context</p>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-red-400 font-mono">
                {active.nativeTokens.toLocaleString()}
              </span>
              <span className="text-xs text-red-400/80 ml-1.5">tokens/turn</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-red-900/30 text-xs text-slate-400">
            ❌ Consumes 40–90% of entire context window
          </div>
        </div>

        {/* Splice Code Mode Card */}
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/15 p-5 flex flex-col justify-between shadow-lg shadow-emerald-500/5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <span>Splice Code Mode</span>
              <Zap className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Fixed 3-tool lean protocol</p>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-emerald-400 font-mono">
                {active.spliceTokens}
              </span>
              <span className="text-xs text-emerald-400/80 ml-1.5">tokens/turn</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-900/30 text-xs text-slate-300 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Under 0.2% of context window</span>
          </div>
        </div>

        {/* Total Savings Card */}
        <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              <span>Token Diet Reduction</span>
              <Layers className="h-4 w-4 text-indigo-400" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Zero intermediate bloat</p>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-indigo-400 font-mono">
                {active.savings}
              </span>
              <span className="text-xs text-indigo-300 ml-1.5">Saved</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-indigo-900/30 text-xs text-indigo-200">
            ⚡ {active.endpoints} endpoints ready instantly
          </div>
        </div>
      </div>

      {/* Copy Config Strip */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <code className="text-xs font-mono text-slate-300">
            https://splice.postpipe.in/api/mcp/{selectedKey}
          </code>
        </div>

        <button
          onClick={handleCopy}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/30"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied Cursor Config!' : 'Copy Cursor Config'}</span>
        </button>
      </div>
    </div>
  );
}

