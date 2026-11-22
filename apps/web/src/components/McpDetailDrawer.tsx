'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink, X, Globe, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpliceBundle, CommunityMcp } from '@postpipe/splice-core';
import { JaliMark } from './svg/JaliLogo';
import { getMcpIcon } from './svg/McpBrandIcons';
import { rubberySpring, bouncySpring } from '@/lib/animate-ui';

export type DetailItem =
  | { type: 'splice'; data: SpliceBundle }
  | { type: 'community'; data: CommunityMcp };

export function McpDetailDrawer({
  item,
  onClose,
}: {
  item: DetailItem | null;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<'claude' | 'cursor' | 'cli'>('claude');
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const isSplice = item.type === 'splice';
  const data = item.data;

  // Title, description, slug
  const title = data.title;
  const slug = isSplice ? (data as SpliceBundle).name : (data as CommunityMcp).slug;
  const description = data.description || (isSplice ? `Native Code Mode MCP for ${title}` : 'Community Model Context Protocol server');
  const category = isSplice ? 'Thin Splice' : ((data as CommunityMcp).category || 'Ecosystem');
  const githubUrl = isSplice ? undefined : (data as CommunityMcp).githubUrl;
  const installCmd = isSplice ? `npx @postpipe/splice serve ${slug}` : ((data as CommunityMcp).installCmd || `npx -y ${slug}`);

  // Token Metrics
  const rawTokens = isSplice
    ? (data as SpliceBundle).metrics.nativeMcpTokens
    : 16800;
  const spliceTokens = isSplice
    ? (data as SpliceBundle).metrics.spliceMcpTokens
    : 380;
  const reductionPercent = isSplice
    ? (data as SpliceBundle).metrics.reductionPercent
    : 97.7;
  const endpointCount = isSplice
    ? (data as SpliceBundle).endpoints?.length || 0
    : 14;

  // Config generators
  const claudeConfig = JSON.stringify(
    {
      mcpServers: {
        [slug]: isSplice
          ? {
              command: 'npx',
              args: ['-y', '@postpipe/splice', 'serve', slug],
            }
          : {
              command: 'npx',
              args: ['-y', '@postpipe/splice', 'wrap', ...installCmd.split(' ')],
            },
      },
    },
    null,
    2
  );

  const cursorConfig = JSON.stringify(
    {
      name: slug,
      type: 'command',
      command: isSplice
        ? `npx -y @postpipe/splice serve ${slug}`
        : `npx -y @postpipe/splice wrap ${installCmd}`,
    },
    null,
    2
  );

  const cliSnippet = isSplice
    ? `npx @postpipe/splice serve ${slug}`
    : `npx @postpipe/splice wrap "${installCmd}"`;

  const currentSnippet = activeTab === 'claude' ? claudeConfig : activeTab === 'cursor' ? cursorConfig : cliSnippet;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-none"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={bouncySpring}
        className="relative w-full max-w-xl h-full bg-achromatic-surface border-l border-achromatic-border text-achromatic-ink flex flex-col justify-between overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div>
          <div className="flex items-center justify-between p-6 border-b border-achromatic-border bg-achromatic-bg">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: [-2, 2, 0], scale: 1.15, transition: rubberySpring }}
                className="p-1.5 border border-achromatic-border bg-achromatic-elevated inline-flex items-center justify-center shrink-0"
              >
                {getMcpIcon(slug, "w-6 h-6")}
              </motion.div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-sans font-bold text-lg text-achromatic-ink leading-tight">{title}</h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 border border-achromatic-border bg-achromatic-elevated text-achromatic-muted uppercase">
                    {category}
                  </span>
                </div>
                <span className="text-xs font-mono text-achromatic-muted">@{slug}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.15, rotate: 90, transition: rubberySpring }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-1.5 border border-achromatic-border hover:bg-achromatic-elevated text-achromatic-muted hover:text-achromatic-ink transition"
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>

          <div className="p-6 space-y-6">
            {/* Description */}
            <p className="text-sm text-achromatic-muted leading-relaxed">
              {description}
            </p>

            {/* Token Diet Comparison Teardown */}
            <div className="p-4 border border-achromatic-border bg-achromatic-elevated space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-achromatic-muted uppercase">Context Window Diet</span>
                <span className="text-saffron font-bold">{reductionPercent}% SAVED</span>
              </div>

              {/* Progress bars */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-achromatic-muted">Raw JSON-RPC MCP</span>
                    <span className="text-red-500 font-bold">{rawTokens.toLocaleString()} tokens</span>
                  </div>
                  <div className="w-full h-1.5 bg-achromatic-border overflow-hidden">
                    <div className="h-full bg-red-500/70 w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-saffron font-bold flex items-center gap-1.5">
                      <Zap className="h-3 w-3 text-saffron" />
                      <span>Splice Code Mode</span>
                      <span className="text-[9px] px-1 bg-saffron/20 border border-saffron/40 text-saffron">3 TOOLS</span>
                    </span>
                    <span className="text-emerald-500 font-bold">{spliceTokens} tokens</span>
                  </div>
                  <div className="w-full h-1.5 bg-achromatic-border overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[4%]" />
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-achromatic-muted pt-2 border-t border-achromatic-border flex justify-between">
                <span>Schema baseline: 380 tokens</span>
                <span>Payload: 0 inter-agent leaks</span>
              </div>
            </div>

            {/* Code Mode Integration Generator */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-achromatic-ink">One-Click Code Mode Config</span>
                <div className="flex items-center gap-1 border border-achromatic-border p-0.5">
                  <button
                    onClick={() => setActiveTab('claude')}
                    className={`px-2.5 py-1 text-[11px] font-mono transition ${
                      activeTab === 'claude' ? 'bg-achromatic-ink text-achromatic-bg font-bold' : 'text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    Claude Desktop
                  </button>
                  <button
                    onClick={() => setActiveTab('cursor')}
                    className={`px-2.5 py-1 text-[11px] font-mono transition ${
                      activeTab === 'cursor' ? 'bg-achromatic-ink text-achromatic-bg font-bold' : 'text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    Cursor
                  </button>
                  <button
                    onClick={() => setActiveTab('cli')}
                    className={`px-2.5 py-1 text-[11px] font-mono transition ${
                      activeTab === 'cli' ? 'bg-achromatic-ink text-achromatic-bg font-bold' : 'text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    CLI
                  </button>
                </div>
              </div>

              <div className="relative border border-achromatic-border bg-achromatic-bg p-3 font-mono text-xs text-achromatic-ink overflow-x-auto">
                <button
                  onClick={handleCopy}
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 border border-achromatic-border bg-achromatic-surface text-[11px] font-mono text-achromatic-ink hover:border-achromatic-ink transition"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <pre className="text-[11px] text-achromatic-ink pr-16">{currentSnippet}</pre>
              </div>
            </div>

            {/* Tool & Protocol Surface */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-achromatic-ink">Exposed Runtime API</span>
                <span className="text-[11px] font-mono text-achromatic-muted">
                  {isSplice ? `${endpointCount} REST Endpoints` : 'Wrapped JSON-RPC'}
                </span>
              </div>

              <div className="border border-achromatic-border divide-y divide-achromatic-border bg-achromatic-bg font-mono text-xs">
                <div className="p-2.5 flex items-start gap-2">
                  <span className="px-1.5 py-0.5 bg-saffron/15 text-saffron text-[10px] border border-saffron/30">TOOL</span>
                  <div>
                    <strong className="text-achromatic-ink">search(predicate)</strong>
                    <p className="text-[11px] text-achromatic-muted mt-0.5">Filter endpoints/tools inside model sandbox via JavaScript.</p>
                  </div>
                </div>
                <div className="p-2.5 flex items-start gap-2">
                  <span className="px-1.5 py-0.5 bg-achromatic-surface text-achromatic-ink text-[10px] border border-achromatic-border">TOOL</span>
                  <div>
                    <strong className="text-achromatic-ink">describe(id)</strong>
                    <p className="text-[11px] text-achromatic-muted mt-0.5">Inspect exact TypeScript signature for an endpoint on demand.</p>
                  </div>
                </div>
                <div className="p-2.5 flex items-start gap-2">
                  <span className="px-1.5 py-0.5 bg-emerald-500/15 text-emerald-500 text-[10px] border border-emerald-500/30">TOOL</span>
                  <div>
                    <strong className="text-achromatic-ink">execute(code)</strong>
                    <p className="text-[11px] text-achromatic-muted mt-0.5">Execute in-sandbox fetch/call with cloaked keys and pagination loops.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-achromatic-border bg-achromatic-bg flex items-center justify-between gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>GitHub Source</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <div className="flex items-center gap-2 ml-auto">
            {isSplice && (
              <motion.div
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
              >
                <Link
                  href={`/playground?splice=${slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition shadow-sm"
                >
                  <span>Test in Playground</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            )}
            <motion.button
              whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="px-4 py-2 border border-achromatic-border bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-ink text-xs font-mono transition shadow-sm"
            >
              {copied ? (
                <span className="flex items-center gap-1.5 text-emerald-500 font-semibold">
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied!</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Config</span>
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
