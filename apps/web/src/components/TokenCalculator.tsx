'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Flame, Layers, ShieldCheck, Zap, AlertCircle } from 'lucide-react';
import { TokenTeardownDiagram } from './svg/TeardownDiagrams';
import { RangoliStars } from './svg/IndianIcons';
import { rubberySpring, bouncySpring } from '@/lib/animate-ui';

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
  cloudflare: { name: 'Cloudflare', endpoints: 310, nativeTokens: 186000, spliceTokens: 380, savings: '99.8%' },
  custom: { name: 'Custom OpenAPI', endpoints: 50, nativeTokens: 25000, spliceTokens: 380, savings: '98.5%' },
};

export default function TokenCalculator() {
  const [selectedKey, setSelectedKey] = useState<string>('stripe');
  const [customEndpoints, setCustomEndpoints] = useState<number>(50);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'claude' | 'cursor' | 'cli'>('claude');

  const active = selectedKey === 'custom'
    ? {
        name: 'Custom OpenAPI Spec',
        endpoints: customEndpoints,
        nativeTokens: customEndpoints * 500,
        spliceTokens: 380,
        savings: `${(((customEndpoints * 500 - 380) / (customEndpoints * 500)) * 100).toFixed(1)}%`,
      }
    : PRESETS[selectedKey];

  const claudeConfig = JSON.stringify(
    {
      mcpServers: {
        [selectedKey]: {
          url: `https://splice.postpipe.in/api/mcp/${selectedKey}`,
        },
      },
    },
    null,
    2
  );

  const cursorConfig = JSON.stringify(
    {
      name: selectedKey,
      type: 'command',
      command: `npx -y @postpipe/splice serve ${selectedKey}`,
    },
    null,
    2
  );

  const cliSnippet = `npx @postpipe/splice serve ${selectedKey}`;
  const currentSnippet = activeTab === 'claude' ? claudeConfig : activeTab === 'cursor' ? cursorConfig : cliSnippet;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-achromatic-border bg-achromatic-surface p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <div className="flex items-center gap-2 text-saffron text-xs font-mono uppercase font-bold tracking-wider">
            <RangoliStars className="h-2.5 text-saffron" />
            <span>Token Diet Teardown Calculator</span>
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink mt-1">
            Calculate your context window savings
          </h3>
        </div>

        {/* Preset Selector */}
        <div className="flex flex-wrap gap-1.5 border border-achromatic-border p-1 bg-achromatic-bg">
          {Object.entries(PRESETS).map(([key, item]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.05, transition: rubberySpring }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSelectedKey(key)}
              className={`px-3 py-1 text-xs font-mono transition-colors ${
                selectedKey === key
                  ? 'bg-achromatic-ink text-achromatic-bg font-bold shadow-sm'
                  : 'text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              {item.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Custom Slider if selected */}
      {selectedKey === 'custom' && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 border border-achromatic-border bg-achromatic-bg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="text-achromatic-muted uppercase">Endpoints in Spec:</span>
            <strong className="text-achromatic-ink text-sm">{customEndpoints}</strong>
          </div>
          <input
            type="range"
            min="5"
            max="1200"
            step="5"
            value={customEndpoints}
            onChange={(e) => setCustomEndpoints(parseInt(e.target.value, 10))}
            className="w-full sm:w-64 accent-saffron"
          />
        </motion.div>
      )}

      {/* Visual Teardown Diagram */}
      <div className="p-4 border border-achromatic-border bg-achromatic-bg">
        <TokenTeardownDiagram className="w-full max-w-xl mx-auto h-auto text-achromatic-muted" />
      </div>

      {/* 3 Metric Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Traditional MCP Card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02, transition: rubberySpring }}
          className="border border-red-500/40 bg-achromatic-bg p-5 flex flex-col justify-between shadow-sm cursor-default"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-red-500 uppercase">
              <span>Traditional MCP</span>
              <Flame className="h-4 w-4 text-red-500" />
            </div>
            <p className="text-xs text-achromatic-muted mt-1 font-mono">Dumps full JSON schemas</p>
            <div className="mt-4">
              <span className="text-3xl font-mono font-bold text-red-500">
                {active.nativeTokens.toLocaleString()}
              </span>
              <span className="text-xs text-red-500/80 ml-1.5 font-mono">tokens</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-red-500/20 text-[11px] font-mono text-achromatic-muted flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0" />
            <span>Consumes 40–90% of context window</span>
          </div>
        </motion.div>

        {/* Splice Code Mode Card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02, transition: rubberySpring }}
          className="border border-saffron bg-saffron/5 p-5 flex flex-col justify-between shadow-sm cursor-default"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-saffron uppercase font-bold">
              <span>Splice Code Mode</span>
              <Zap className="h-4 w-4 text-saffron" />
            </div>
            <p className="text-xs text-achromatic-muted mt-1 font-mono">Fixed 3-tool lean protocol</p>
            <div className="mt-4">
              <span className="text-3xl font-mono font-bold text-emerald-500">
                {active.spliceTokens}
              </span>
              <span className="text-xs text-emerald-500/80 ml-1.5 font-mono">tokens</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-saffron/30 text-[11px] font-mono text-achromatic-ink flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-saffron" />
            <span>Under 0.2% of context window</span>
          </div>
        </motion.div>

        {/* Total Savings Card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02, transition: rubberySpring }}
          className="border border-achromatic-border bg-achromatic-bg p-5 flex flex-col justify-between shadow-sm cursor-default"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-achromatic-ink uppercase font-bold">
              <span>Token Reduction</span>
              <Layers className="h-4 w-4 text-achromatic-ink" />
            </div>
            <p className="text-xs text-achromatic-muted mt-1 font-mono">Zero intermediate bloat</p>
            <div className="mt-4">
              <span className="text-3xl font-mono font-bold text-achromatic-ink">
                {active.savings}
              </span>
              <span className="text-xs text-saffron ml-1.5 font-mono">Saved</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-achromatic-border text-[11px] font-mono text-achromatic-muted flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-saffron shrink-0" />
            <span>{active.endpoints} endpoints ready instantly</span>
          </div>
        </motion.div>
      </div>

      {/* Copy Config Strip */}
      <div className="border border-achromatic-border bg-achromatic-bg p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 border border-achromatic-border p-1">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('claude')}
            className={`px-3 py-1 text-xs font-mono transition-colors ${
              activeTab === 'claude' ? 'bg-achromatic-ink text-achromatic-bg font-bold shadow-sm' : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            Claude Desktop
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('cursor')}
            className={`px-3 py-1 text-xs font-mono transition-colors ${
              activeTab === 'cursor' ? 'bg-achromatic-ink text-achromatic-bg font-bold shadow-sm' : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            Cursor
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('cli')}
            className={`px-3 py-1 text-xs font-mono transition-colors ${
              activeTab === 'cli' ? 'bg-achromatic-ink text-achromatic-bg font-bold shadow-sm' : 'text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            CLI
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.04, y: -1, transition: rubberySpring }}
          whileTap={{ scale: 0.94 }}
          onClick={handleCopy}
          className="px-4 py-2 bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition flex items-center justify-center gap-1.5 shrink-0 shadow-sm"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-white" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied Config!' : 'Copy Config'}</span>
        </motion.button>
      </div>
    </div>
  );
}
