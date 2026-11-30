'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { LotusButton } from '@/components/CraftButtons';
import { SpliceLoader } from '@/components/SpliceLoader';
import { dispatchEnvSetupGuide, getRequiredEnvVars } from '@/lib/service-env';
import {
  Check,
  Copy,
  Terminal,
  Code2,
  Key,
  ShieldCheck,
  ArrowLeft,
  Share2
} from 'lucide-react';

interface CoworkBundle {
  id: string;
  userId: string;
  slug: string;
  title: string;
  userPrompt: string;
  mcps: string[];
  description?: string;
  systemInstructions?: string;
  sampleCapabilities?: string[];
  requiredEnv?: string[];
  createdAt?: string;
}

export default function BundleSharePage() {
  const params = useParams();
  const id = params?.id as string;

  const [bundle, setBundle] = useState<CoworkBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeIde, setActiveIde] = useState<'cursor' | 'claude' | 'antigravity' | 'vscode'>('cursor');

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/cowork/bundles/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.bundle) setBundle(data.bundle);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center font-mono text-xs text-achromatic-muted">
        <SpliceLoader className="w-5 h-5 text-saffron mr-2" />
        <span>Resolving CoWork Bundle...</span>
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-editorial text-2xl text-achromatic-ink mb-2">Bundle Not Found</h2>
        <p className="font-sans text-xs text-achromatic-muted mb-6">
          The requested CoWork bundle could not be found or may have been deleted.
        </p>
        <LotusButton href="/cowork">Go to CoWork Studio</LotusButton>
      </div>
    );
  }

  const mcps = bundle.mcps || [];
  const mcpsJoined = mcps.join(',');
  const bundleReference = bundle.id;

  const getIdeConfig = () => {
    const args = ['-y', '@splice-mcp/splice', 'cowork', bundleReference];

    if (activeIde === 'cursor' || activeIde === 'claude') {
      return JSON.stringify(
        {
          mcpServers: {
            [bundle.slug || 'splice-cowork']: {
              command: 'npx',
              args,
            },
          },
        },
        null,
        2
      );
    }

    if (activeIde === 'antigravity') {
      return JSON.stringify(
        {
          mcp: {
            servers: {
              [bundle.slug || 'splice-cowork']: {
                command: 'npx',
                args,
              },
            },
          },
        },
        null,
        2
      );
    }

    return JSON.stringify(
      {
        'mcp.servers': {
          [bundle.slug || 'splice-cowork']: {
            command: 'npx',
            args,
          },
        },
      },
      null,
      2
    );
  };

  const currentCode = getIdeConfig();
  const cliInjectionCmd = `npx @splice-mcp/splice cowork ${bundleReference}`;
  const aiPrompt = `Configure the @splice-mcp/splice CoWork MCP server for "${bundle.title}" weaving [${mcps.join(', ')}].
Command: npx -y @splice-mcp/splice cowork ${bundleReference}
This compiles all ${mcps.length} APIs into unified Code Mode meta-tools under 1,500 tokens.`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyCliInjection = () => {
    navigator.clipboard.writeText(cliInjectionCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
    dispatchEnvSetupGuide({
      slug: bundleReference,
      title: bundle.title,
      cli: cliInjectionCmd,
      requiredEnv: getRequiredEnvVars(bundleReference, (bundle as any).requiredEnv, mcps),
    });
  };

  const handleCopyAiPrompt = () => {
    navigator.clipboard.writeText(aiPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 text-achromatic-ink">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/cowork"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to CoWork Studio</span>
        </Link>
      </div>

      {/* Main Bundle Card */}
      <div className="border border-achromatic-border bg-achromatic-surface rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-achromatic-border">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-saffron">
              <span>Splice CoWork Bundle</span>
              <span className="text-[10px] text-achromatic-muted">({bundle.id})</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
              {bundle.title}
            </h1>
            {bundle.description && (
              <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-2xl leading-relaxed">
                {bundle.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedShare ? 'Copied Link' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Natural Language Prompt */}
        <div className="py-5 border-b border-achromatic-border">
          <div className="text-[11px] font-mono text-achromatic-muted uppercase tracking-wider mb-1.5">
            Original Developer Intent:
          </div>
          <p className="font-sans text-sm text-achromatic-ink italic leading-relaxed">
            &ldquo;{bundle.userPrompt}&rdquo;
          </p>
        </div>

        {/* Braided Tools Cluster */}
        <div className="py-5 border-b border-achromatic-border">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs font-medium text-achromatic-ink">
              Included MCPs ({mcps.length})
            </span>
            <span className="font-mono text-[11px] text-achromatic-muted">
              ~{mcps.length * 380} tokens
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mcps.map((slug) => (
              <div
                key={slug}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-achromatic-border bg-achromatic-bg text-achromatic-ink font-mono text-xs"
              >
                <div className="w-4 h-4 flex items-center justify-center shrink-0">
                  {getMcpIcon(slug, 'w-3.5 h-3.5 text-achromatic-ink')}
                </div>
                <span className="font-sans font-medium capitalize">{slug}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Capabilities */}
        {bundle.sampleCapabilities && bundle.sampleCapabilities.length > 0 && (
          <div className="py-5 border-b border-achromatic-border">
            <div className="text-[11px] font-mono text-achromatic-muted uppercase tracking-wider mb-2">
              Autonomous Multi-Tool Capabilities:
            </div>
            <div className="space-y-1.5 font-mono text-xs text-achromatic-ink/90">
              {bundle.sampleCapabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-saffron mt-0.5">&rsaquo;</span>
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Required Secrets */}
        {bundle.requiredEnv && bundle.requiredEnv.length > 0 && (
          <div className="py-4 border-b border-achromatic-border flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono text-achromatic-muted flex items-center gap-1">
              <Key className="w-3 h-3" />
              <span>Required Secrets:</span>
            </span>
            {bundle.requiredEnv.map((env) => (
              <code
                key={env}
                className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/5 border border-achromatic-border font-mono text-[10px] text-achromatic-ink"
              >
                {env}
              </code>
            ))}
          </div>
        )}

        {/* IDE Setup */}
        <div className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
            <div>
              <h3 className="font-editorial text-lg text-achromatic-ink font-normal">
                Install into your IDE
              </h3>
              <p className="font-sans text-xs text-achromatic-muted mt-0.5">
                Connect your AI agent to this entire multi-tool cluster via a single command.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-achromatic-bg border border-achromatic-border rounded-xl font-mono text-xs shrink-0">
              {(['cursor', 'claude', 'antigravity', 'vscode'] as const).map((ide) => (
                <button
                  key={ide}
                  type="button"
                  onClick={() => setActiveIde(ide)}
                  className={`px-3 py-1 rounded-lg capitalize whitespace-nowrap shrink-0 transition cursor-pointer ${
                    activeIde === ide
                      ? 'bg-achromatic-surface text-achromatic-ink font-medium border border-achromatic-border shadow-2xs'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  {ide === 'vscode' ? 'VS Code' : ide === 'claude' ? 'Claude' : ide === 'antigravity' ? 'Antigravity' : 'Cursor'}
                </button>
              ))}
            </div>
          </div>

          {/* Snippet */}
          <div className="relative mt-2 border border-achromatic-border rounded-xl bg-achromatic-bg p-4 font-mono text-xs">
            <button
              onClick={handleCopyCode}
              className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-[11px] text-achromatic-ink transition cursor-pointer"
            >
              {copiedCode ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy JSON'}</span>
            </button>

            <pre className="text-achromatic-ink overflow-x-auto pr-24 py-1 leading-relaxed text-[12px]">
              {currentCode}
            </pre>
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-achromatic-border">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyCliInjection}
                className="inline-flex items-center gap-2 px-4 py-2 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-mono text-xs rounded-xl transition cursor-pointer font-medium"
              >
                {copiedCli ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied CLI Command</span>
                  </>
                ) : (
                  <span>Copy CLI Injection</span>
                )}
              </button>

              <button
                onClick={handleCopyAiPrompt}
                className="inline-flex items-center gap-2 px-4 py-2 border border-saffron/40 bg-saffron/10 hover:bg-saffron/15 text-saffron font-mono text-xs rounded-xl transition cursor-pointer font-medium"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied Prompt for AI</span>
                  </>
                ) : (
                  <>
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Copy Prompt for AI</span>
                  </>
                )}
              </button>
            </div>

            <span className="font-mono text-[11px] text-achromatic-muted">
              <code>npx @splice-mcp/splice cowork {bundleReference}</code>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

