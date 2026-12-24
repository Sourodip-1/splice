'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Layers, Bot, Check, Copy, Plus, Save, ArrowLeft, X, AlertCircle, Terminal } from 'lucide-react';
import { McpPickerModal } from '@/components/McpPickerModal';
import { BundleToolSelector, type BundleTool } from '@/components/BundleToolSelector';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { ChakraWeaveButton } from '@/components/CraftButtons';

export default function CreateBundlePage() {
  const router = useRouter();

  const [mode, setMode] = useState<'ai' | 'manual'>('manual');

  // AI-Assisted inputs
  const [prompt, setPrompt] = useState<string>('');
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);

  // Bundle fields — intentionally empty until the user (or the AI) fills them.
  const [title, setTitle] = useState<string>('');
  const [slug, setSlug] = useState<string>('');
  const [shortDescription, setShortDescription] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<string>('Developer Tools');
  const [activeMcps, setActiveMcps] = useState<string[]>([]);
  const [systemInstructions, setSystemInstructions] = useState<string>('');
  const [sampleCapabilities, setSampleCapabilities] = useState<string[]>([]);
  const [requiredEnvInput, setRequiredEnvInput] = useState<string>('');
  const [tagsInput, setTagsInput] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>('');

  // Tools
  const [bundleTools, setBundleTools] = useState<BundleTool[]>([]);

  // Manual picker modal
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [publishedBundle, setPublishedBundle] = useState<{
    title: string;
    slug: string;
    addCommand: string;
    runCommand: string;
  } | null>(null);
  const [copiedCli, setCopiedCli] = useState<'add' | 'run' | null>(null);

  const derivedSlug = (slug.trim() || title.trim())
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/^-+|-+$/g, '');

  const copyCli = async (text: string, kind: 'add' | 'run') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCli(kind);
      setTimeout(() => setCopiedCli(null), 1800);
    } catch {
      // ignore
    }
  };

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

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMessage(data.error || 'Splice Loom synthesis failed');
        return;
      }

      const bundle = data.bundle;
      if (!bundle) {
        setErrorMessage('Splice Loom returned no bundle data.');
        return;
      }

      if (bundle.title) setTitle(bundle.title);
      if (bundle.slug) setSlug(bundle.slug);
      if (bundle.shortDescription) setShortDescription(bundle.shortDescription);
      if (bundle.description) setDescription(bundle.description);
      if (Array.isArray(bundle.mcps) && bundle.mcps.length > 0) {
        setActiveMcps(bundle.mcps);
      }
      if (bundle.systemInstructions) setSystemInstructions(bundle.systemInstructions);
      if (Array.isArray(bundle.sampleCapabilities)) {
        setSampleCapabilities(bundle.sampleCapabilities);
      }
      if (Array.isArray(bundle.requiredEnv)) {
        setRequiredEnvInput(bundle.requiredEnv.join(', '));
      }
      if (Array.isArray(bundle.mcps) && bundle.mcps.length > 0) {
        setTagsInput([...bundle.mcps, 'bundle'].join(', '));
      }
    } catch {
      setErrorMessage('Network error communicating with Splice Loom AI');
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleToggleMcp = (mcpSlug: string) => {
    setActiveMcps((prev) =>
      prev.includes(mcpSlug) ? prev.filter((s) => s !== mcpSlug) : [...prev, mcpSlug]
    );
  };

  const handleSubmit = async (isDraft: boolean) => {
    if (!title.trim()) {
      setErrorMessage('Bundle title is required.');
      return;
    }
    if (!shortDescription.trim()) {
      setErrorMessage('Bundle short description is required.');
      return;
    }
    if (activeMcps.length === 0) {
      setErrorMessage('Select at least one MCP server for this bundle.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);

    const requiredEnv = requiredEnvInput
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean)
      .map((v) => v.toUpperCase().replace(/[^A-Z0-9_]/g, '_'));

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/marketplace/bundles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim() || title.trim(),
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          category,
          logoUrl: logoUrl.trim(),
          tags: tags.length > 0 ? tags : activeMcps,
          searchKeywords: [...tags, ...activeMcps],
          mcps: activeMcps,
          tools: bundleTools,
          systemInstructions,
          exampleUseCases: sampleCapabilities,
          requiredEnv,
          isPublic: true,
          isDraft,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMessage(data.error || 'Failed to create bundle');
        return;
      }

      if (isDraft) {
        router.push('/dashboard/bundles');
      } else {
        const bundleSlug = data.bundle?.slug || data.bundle?.id || derivedSlug;
        setPublishedBundle({
          title: data.bundle?.title || title.trim(),
          slug: bundleSlug,
          addCommand: data?.cliInjection?.addCommand || `npx @splice-mcp/splice add ${bundleSlug}`,
          runCommand: data?.cliInjection?.runCommand || `npx @splice-mcp/splice run ${bundleSlug}`,
        });
      }
    } catch {
      setErrorMessage('Network error creating bundle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <div className="flex items-center justify-between pb-6 border-b border-achromatic-border">
        <div>
          <Link
            href="/dashboard/bundles"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Bundles</span>
          </Link>
          <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
            Create Bundle
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1">
            Combine MCP servers into one bundle for Cursor, Claude, Antigravity, and VS Code.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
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

        <button
          type="button"
          onClick={() => setMode('ai')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition cursor-pointer border ${
            mode === 'ai'
              ? 'bg-saffron text-white border-saffron shadow-xs'
              : 'bg-achromatic-surface text-achromatic-muted border-achromatic-border hover:border-achromatic-ink/40'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI-Assisted (Splice Loom)</span>
        </button>
      </div>

      {mode === 'ai' && (
        <div className="p-6 rounded-2xl border border-saffron/30 bg-achromatic-surface space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-saffron" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
                Splice Loom AI Architect
              </h3>
            </div>
            <span className="text-[11px] font-mono text-achromatic-muted">Powered by Mistral</span>
          </div>

          <p className="font-sans text-xs text-achromatic-muted">
            Describe what you want your AI agent to accomplish across multiple APIs and platforms:
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            placeholder="e.g. Audit our vault credentials, update CI/CD variables, and alert the team..."
            className="w-full p-3.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
          />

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
              Included MCP Servers ({activeMcps.length})
            </h3>
            <p className="font-sans text-xs text-achromatic-muted mt-0.5">
              These servers are compiled together into a single Code Mode bundle.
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
            No MCPs selected. Add MCPs from the catalog or use Splice Loom.
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            {activeMcps.map((mcpSlug) => (
              <div
                key={mcpSlug}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink"
              >
                {getMcpIcon(mcpSlug, 'w-4 h-4')}
                <span className="font-bold">{mcpSlug}</span>
                <button
                  type="button"
                  onClick={() => handleToggleMcp(mcpSlug)}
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

      {/* Tool selection */}
      <BundleToolSelector mcps={activeMcps} onChange={setBundleTools} />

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
                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/^-+|-+$/g, ''));
              }}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">URL Slug *</label>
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
            Detailed Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60"
            >
              {[
                'Developer Tools',
                'DevOps & Cloud',
                'Security & Auth',
                'Databases',
                'Communication',
                'AI & ML',
                'Productivity',
                'Monitoring',
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="docker, slack, devops"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
            />
          </div>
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
            Sample Capabilities (one per line)
          </label>
          <textarea
            value={sampleCapabilities.join('\n')}
            onChange={(e) =>
              setSampleCapabilities(
                e.target.value
                  .split('\n')
                  .map((v) => v.trim())
                  .filter(Boolean)
              )
            }
            rows={3}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Logo Image URL <span className="text-achromatic-muted">(optional)</span>
          </label>
          <input
            type="url"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://example.com/logo.png"
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Required Env Variable Names (comma separated)
          </label>
          <input
            type="text"
            value={requiredEnvInput}
            onChange={(e) => setRequiredEnvInput(e.target.value)}
            placeholder="STRIPE_API_KEY, GITHUB_TOKEN"
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>
      </div>

      {derivedSlug && activeMcps.length > 0 && !publishedBundle && (
        <div className="p-4 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-achromatic-muted">
            <Terminal className="h-3.5 w-3.5" />
            <span>Generated Bundle CLI Injection Preview</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-achromatic-border bg-achromatic-bg px-3 py-2 font-mono text-xs text-achromatic-ink">
            <span className="truncate">$ npx @splice-mcp/splice add {derivedSlug}</span>
            <button
              type="button"
              onClick={() => copyCli(`npx @splice-mcp/splice add ${derivedSlug}`, 'add')}
              className="shrink-0 text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
              aria-label="Copy bundle add command"
            >
              {copiedCli === 'add' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      )}

      {publishedBundle && (
        <div className="p-5 rounded-2xl border border-emerald-500/30 bg-achromatic-surface space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-achromatic-ink">
              <Check className="h-4 w-4 text-emerald-500" />
              <span>Bundle Published — CLI Injection Ready</span>
            </div>
            <span className="font-mono text-xs text-achromatic-muted">/{publishedBundle.slug}</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-achromatic-border bg-achromatic-bg px-3 py-2 font-mono text-xs text-achromatic-ink">
              <span className="truncate">$ {publishedBundle.addCommand}</span>
              <button
                type="button"
                onClick={() => copyCli(publishedBundle.addCommand, 'add')}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
              >
                {copiedCli === 'add' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCli === 'add' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-achromatic-border bg-achromatic-bg px-3 py-2 font-mono text-xs text-achromatic-ink">
              <span className="truncate">$ {publishedBundle.runCommand}</span>
              <button
                type="button"
                onClick={() => copyCli(publishedBundle.runCommand, 'run')}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
              >
                {copiedCli === 'run' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCli === 'run' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href={`/cowork/bundle/${publishedBundle.slug}`}
              className="inline-flex h-8 items-center rounded-md bg-achromatic-ink px-3 text-xs font-medium text-achromatic-bg hover:opacity-90"
            >
              View Bundle Page
            </Link>
            <Link
              href="/cowork"
              className="inline-flex h-8 items-center rounded-md border border-achromatic-border bg-achromatic-bg px-3 text-xs font-medium text-achromatic-ink hover:bg-achromatic-elevated"
            >
              Browse CoWork
            </Link>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-mono text-red-500 flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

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

      <McpPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        activeSlugs={activeMcps}
        onAddStrand={handleToggleMcp}
      />
    </div>
  );
}
