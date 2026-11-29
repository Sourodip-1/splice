'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Layers,
  Bot,
  Check,
  Plus,
  Save,
  ArrowLeft,
  X,
  Code2,
  Key,
  Terminal,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { McpPickerModal } from '@/components/McpPickerModal';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { ChakraWeaveButton } from '@/components/CraftButtons';

type CreationMode = 'ai-loom' | 'manual';

const PRESET_IDEAS = [
  {
    label: 'Docker + Slack Ops',
    prompt: 'Monitor Docker containers on our production host and post incident alerts to Slack in #infra',
  },
  {
    label: 'Billing & Repo Triage',
    prompt: 'Track Stripe failed charges, cross-reference customer GitHub issues, and alert on Slack',
  },
  {
    label: 'SecOps Key Rotation',
    prompt: 'Audit 1Password vault credentials, update GitLab CI/CD protected variables, and broadcast rotation signal over Ably',
  },
];

export default function CreateBundlePage() {
  const router = useRouter();

  const [mode, setMode] = useState<CreationMode>('ai-loom');

  // AI-Assisted inputs
  const [prompt, setPrompt] = useState<string>('Monitor Docker containers on our production host and post incident alerts to Slack in #infra');
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);

  // Bundle Fields
  const [title, setTitle] = useState<string>('Docker & Slack Incident Responder');
  const [slug, setSlug] = useState<string>('docker-slack-ops');
  const [shortDescription, setShortDescription] = useState<string>('Inspects container health, restarts crashed containers, and posts triage reports to Slack in 1 turn.');
  const [description, setDescription] = useState<string>('Autonomous operations bundle linking Docker runtime inspection with Slack team notifications. Avoids 80k context bloat by executing multi-API inspection loops in an isolated sandbox.');
  const [category, setCategory] = useState<string>('DevOps & Cloud');
  const [activeMcps, setActiveMcps] = useState<string[]>(['docker', 'slack']);
  const [systemInstructions, setSystemInstructions] = useState<string>('You have access to Docker and Slack Code Mode tools. Use search to find container and messaging methods, and execute to query both in 1 turn.');
  const [sampleCapabilities, setSampleCapabilities] = useState<string[]>([
    'Inspect container status and filter exited containers',
    'Restart exited container and post log snippet to Slack #infra',
  ]);
  const [requiredEnv, setRequiredEnv] = useState<string[]>(['DOCKER_HOST', 'SLACK_BOT_TOKEN']);
  const [tagsInput, setTagsInput] = useState<string>('docker, slack, devops, incidents');

  // Manual picker modal
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Call Splice Loom AI Synthesis (Mistral Large)
  const handleSynthesize = async () => {
    if (!prompt.trim()) return;
    setIsSynthesizing(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/cowork/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.title) setTitle(data.title);
        if (data.slug) setSlug(data.slug);
        if (data.description) {
          setShortDescription(data.description);
          setDescription(data.description);
        }
        if (data.mcps && Array.isArray(data.mcps)) setActiveMcps(data.mcps);
        if (data.systemInstructions) setSystemInstructions(data.systemInstructions);
        if (data.sampleCapabilities && Array.isArray(data.sampleCapabilities)) {
          setSampleCapabilities(data.sampleCapabilities);
        }
        if (data.requiredEnv && Array.isArray(data.requiredEnv)) {
          setRequiredEnv(data.requiredEnv);
        }
        if (data.mcps && Array.isArray(data.mcps)) {
          setTagsInput([...data.mcps, 'bundle', 'codemode'].join(', '));
        }
      } else {
        const err = await res.json();
        setErrorMessage(err.error || 'Splice Loom synthesis failed');
      }
    } catch {
      setErrorMessage('Network error communicating with Splice Loom AI');
    } finally {
      setIsSynthesizing(false);
    }
  };

  // Add / Remove MCP strands
  const handleToggleMcp = (mcpSlug: string) => {
    setActiveMcps((prev) =>
      prev.includes(mcpSlug) ? prev.filter((s) => s !== mcpSlug) : [...prev, mcpSlug]
    );
  };

  // Submission
  const handleSubmit = async (isDraft: boolean) => {
    if (!title.trim()) {
      alert('Bundle title is required.');
      return;
    }

    if (activeMcps.length === 0) {
      alert('Please braid at least one MCP server into this bundle.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/marketplace/bundles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim(),
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          category,
          tags: tags.length > 0 ? tags : activeMcps,
          searchKeywords: [...tags, ...activeMcps],
          mcps: activeMcps,
          systemInstructions,
          exampleUseCases: sampleCapabilities,
          requiredEnv,
          isPublic: true,
          isDraft,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (isDraft) {
          router.push('/dashboard/drafts');
        } else {
          router.push(`/cowork/bundle/${data.bundle?.id || ''}`);
        }
      } else {
        const err = await res.json();
        setErrorMessage(err.error || 'Failed to create bundle');
      }
    } catch {
      setErrorMessage('Network error creating bundle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-achromatic-border">
        <div>
          <Link
            href="/dashboard/bundles"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Bundles</span>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
              Create Splice Bundle
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-saffron/40 bg-saffron/10 text-saffron text-xs font-mono font-semibold">
              <Layers className="w-3 h-3" />
              <span>Splice Loom</span>
            </span>
          </div>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1">
            Braid multiple MCP specifications into one sub-1.5k token Code Mode meta-server for Cursor, Claude, Antigravity, and VS Code.
          </p>
        </div>
      </div>

      {/* Creation Mode Tabs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('ai-loom')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition cursor-pointer border ${
            mode === 'ai-loom'
              ? 'bg-saffron text-white border-saffron shadow-xs'
              : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI-Assisted (Splice Loom)</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('manual')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition cursor-pointer border ${
            mode === 'manual'
              ? 'bg-achromatic-ink text-achromatic-bg border-achromatic-ink font-semibold'
              : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Manual MCP Selector</span>
        </button>
      </div>

      {/* MODE 1: Splice Loom Prompt Box */}
      {mode === 'ai-loom' && (
        <div className="p-6 rounded-2xl border border-saffron/30 bg-achromatic-surface space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-saffron" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
                Splice Loom AI Architect
              </h3>
            </div>
            <span className="text-[11px] font-mono text-emerald-500">
              Powered by Mistral Large
            </span>
          </div>

          <p className="font-sans text-xs text-achromatic-muted">
            Describe what you want your AI agent to accomplish across multiple APIs and platforms:
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            placeholder="e.g. Audit 1Password vault credentials, update GitLab CI/CD variables, and alert on Ably..."
            className="w-full p-3.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
          />

          {/* Quick Idea Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-achromatic-muted">Try prompt:</span>
            {PRESET_IDEAS.map((idea) => (
              <button
                key={idea.label}
                type="button"
                onClick={() => setPrompt(idea.prompt)}
                className="px-2.5 py-1 rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-saffron/40 text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink transition cursor-pointer"
              >
                {idea.label}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <ChakraWeaveButton
              type="button"
              onClick={handleSynthesize}
              disabled={isSynthesizing || !prompt.trim()}
              className="disabled:opacity-50"
            >
              {isSynthesizing ? 'Synthesizing Bundle Architecture...' : 'Weave Bundle with Splice Loom'}
            </ChakraWeaveButton>
          </div>
        </div>
      )}

      {/* Braided MCP Strands Selector */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
              Braided MCP Strands ({activeMcps.length})
            </h3>
            <p className="font-sans text-xs text-achromatic-muted mt-0.5">
              These servers will be compiled together into a unified QuickJS isolate.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add MCP from Catalog</span>
          </button>
        </div>

        {activeMcps.length === 0 ? (
          <div className="p-8 text-center rounded-xl border border-dashed border-achromatic-border text-xs font-mono text-achromatic-muted">
            No MCPs selected. Click &ldquo;Add MCP from Catalog&rdquo; or use Splice Loom above.
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            {activeMcps.map((slug) => (
              <div
                key={slug}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink"
              >
                {getMcpIcon(slug, 'w-4 h-4')}
                <span className="font-bold">{slug}</span>
                <button
                  type="button"
                  onClick={() => handleToggleMcp(slug)}
                  className="text-achromatic-muted hover:text-red-500 transition cursor-pointer ml-1"
                  title="Remove MCP"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Context Footprint Summary */}
      <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-achromatic-ink font-semibold flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-saffron" />
            <span>Context Footprint: ~1,150 tokens</span>
          </span>
          <span className="text-achromatic-muted">
            vs ~84,000 raw schema tokens
          </span>
        </div>
        <div className="w-full h-1 rounded-full bg-achromatic-border overflow-hidden">
          <div className="h-full bg-saffron w-[98.9%] rounded-full" />
        </div>
      </div>

      {/* Bundle Metadata Form */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          Bundle Metadata
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
              Bundle Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '-'));
              }}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
              URL Slug *
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Short Description *
          </label>
          <input
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Compiled System Instructions
          </label>
          <textarea
            value={systemInstructions}
            onChange={(e) => setSystemInstructions(e.target.value)}
            rows={3}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Mandatory Tags (Comma separated) *
          </label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
            required
          />
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-mono text-red-500">
          {errorMessage}
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-4 border-t border-achromatic-border flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard/bundles"
          className="px-4 py-2 rounded-xl border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink"
        >
          Cancel
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink hover:border-achromatic-ink transition cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save as Draft</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubmit(false)}
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer shadow-xs disabled:opacity-50"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Publishing...' : 'Publish to Marketplace'}</span>
          </button>
        </div>
      </div>

      {/* Catalog Selector Modal */}
      <McpPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        activeSlugs={activeMcps}
        onAddStrand={handleToggleMcp}
      />
    </div>
  );
}
