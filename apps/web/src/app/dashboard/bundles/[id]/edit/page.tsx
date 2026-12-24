'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save, Plus, X, AlertCircle, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';
import { McpPickerModal } from '@/components/McpPickerModal';
import { BundleToolSelector, type BundleTool } from '@/components/BundleToolSelector';
import { ThemedSelect } from '@/components/ui/themed-select';
import { MARKETPLACE_CATEGORIES } from '@/components/marketplace/MarketplaceCategoryFilter';

const CATEGORY_OPTIONS = MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((c) => ({
  value: c,
  label: c,
}));

export default function EditBundlePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const [ownerId, setOwnerId] = useState('');
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Developer Tools');
  const [version, setVersion] = useState('1.0.0');
  const [changelog, setChangelog] = useState('');
  const [mcps, setMcps] = useState<string[]>([]);
  const [systemInstructions, setSystemInstructions] = useState('');
  const [requiredEnvText, setRequiredEnvText] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [isDraft, setIsDraft] = useState(false);
  const [bundleTools, setBundleTools] = useState<BundleTool[]>([]);
  const [initialTools, setInitialTools] = useState<BundleTool[]>([]);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/marketplace/bundles/${id}`);
        if (!res.ok) {
          setError('Bundle not found.');
          return;
        }
        const data = await res.json();
        const b = data.bundle;
        setOwnerId(b.userId || '');
        setSlug(b.slug || '');
        setTitle(b.title || '');
        setShortDescription(b.shortDescription || '');
        setDescription(b.description || '');
        setCategory(b.category || 'Developer Tools');
        setVersion(b.version || '1.0.0');
        setChangelog(b.changelog || '');
        setMcps(Array.isArray(b.mcps) ? b.mcps : []);
        setSystemInstructions(b.systemInstructions || '');
        setRequiredEnvText(Array.isArray(b.requiredEnv) ? b.requiredEnv.join(', ') : '');
        setLogoUrl(b.logoUrl || '');
        setIsDraft(Boolean(b.isDraft));
        const loadedTools: BundleTool[] = Array.isArray(b.tools)
          ? b.tools.filter((t: any) => t && typeof t === 'object' && t.name)
          : [];
        setInitialTools(loadedTools);
        setBundleTools(loadedTools);
      } catch {
        setError('Failed to load bundle details.');
      } finally {
        setIsLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Bundle title is required.');
      return;
    }

    setIsSaving(true);
    setError('');
    setSavedNotice('');
    try {
      const requiredEnv = requiredEnvText
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);

      const res = await fetch(`/api/marketplace/bundles/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          category,
          version: version.trim() || '1.0.0',
          changelog: changelog.trim() || 'Updated bundle configuration',
          mcps,
          tools: bundleTools,
          logoUrl: logoUrl.trim(),
          systemInstructions: systemInstructions.trim(),
          requiredEnv,
          isDraft,
          isPublic: !isDraft,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to save changes.');
        return;
      }

      setSavedNotice('Bundle updated.');
      setTimeout(() => {
        router.push('/dashboard/bundles');
      }, 650);
    } catch {
      setError('Failed to update bundle.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <SpliceLoader className="w-8 h-8" />
        <span className="font-sans text-xs text-achromatic-muted">Loading bundle...</span>
      </div>
    );
  }

  if (user && ownerId && user.id !== ownerId) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
        <h1 className="font-editorial text-2xl text-achromatic-ink">Unauthorized</h1>
        <p className="font-sans text-xs text-achromatic-muted">
          You can only edit CoWork bundles you created.
        </p>
        <Link href="/dashboard/bundles" className="text-xs font-sans text-saffron hover:underline">
          Back to My Splice Bundles
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6 pb-16">
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <Link
            href="/dashboard/bundles"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-achromatic-muted hover:text-achromatic-ink transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Splice Bundles</span>
          </Link>
          <h1 className="font-editorial text-3xl text-achromatic-ink font-semibold tracking-[-0.03em]">
            Edit CoWork Bundle
          </h1>
          <p className="font-mono text-xs text-achromatic-muted mt-1">{slug || id}</p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 font-sans text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {savedNotice && (
        <div className="p-3.5 rounded-xl border border-saffron/40 bg-saffron/10 text-saffron font-sans text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Included MCPs */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs font-semibold text-achromatic-ink">
            Included MCP Servers ({mcps.length})
          </span>
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-saffron/40 bg-saffron/10 text-saffron font-sans text-xs font-medium hover:bg-saffron/15 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add MCP</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {mcps.map((mcpSlug) => (
            <span
              key={mcpSlug}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-achromatic-border bg-achromatic-bg font-sans text-xs font-medium text-achromatic-ink"
            >
              {getMcpIcon(mcpSlug, 'w-3.5 h-3.5')}
              <span>{mcpSlug}</span>
              <button
                type="button"
                onClick={() => setMcps((prev) => prev.filter((s) => s !== mcpSlug))}
                className="text-achromatic-muted hover:text-red-500 cursor-pointer"
                title={`Remove ${mcpSlug}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {mcps.length === 0 && (
            <span className="font-sans text-xs text-achromatic-muted">
              No MCP servers selected yet.
            </span>
          )}
        </div>
      </div>

      {/* Bundled tools */}
      <BundleToolSelector mcps={mcps} initialTools={initialTools} onChange={setBundleTools} />

      {/* Metadata */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Bundle Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Category
            </label>
            <ThemedSelect value={category} onChange={setCategory} options={CATEGORY_OPTIONS} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Version
            </label>
            <input
              type="text"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="1.0.1"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Required Env Keys (comma separated)
            </label>
            <input
              type="text"
              value={requiredEnvText}
              onChange={(e) => setRequiredEnvText(e.target.value)}
              placeholder="STRIPE_SECRET_KEY, GITHUB_TOKEN"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            Short Description
          </label>
          <input
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            Full Documentation
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60 leading-relaxed"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            Logo Image URL <span className="text-achromatic-muted/70">(optional)</span>
          </label>
          <input
            type="url"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://example.com/logo.png"
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            System Instructions
          </label>
          <textarea
            rows={3}
            value={systemInstructions}
            onChange={(e) => setSystemInstructions(e.target.value)}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            Release / Changelog Note
          </label>
          <input
            type="text"
            value={changelog}
            onChange={(e) => setChangelog(e.target.value)}
            placeholder="Updated tool bindings and instructions"
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
          />
        </div>

        <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isDraft}
            onChange={(e) => setIsDraft(e.target.checked)}
            className="rounded border-achromatic-border accent-[#EA580C]"
          />
          <span className="font-sans text-xs text-achromatic-ink">
            Save as private draft (unlisted from CoWork marketplace)
          </span>
        </label>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link
          href="/dashboard/bundles"
          className="px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface font-sans text-xs font-medium text-achromatic-ink hover:border-achromatic-ink transition"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-saffron text-white font-sans text-xs font-semibold hover:bg-saffron/90 transition cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
        </button>
      </div>

      <McpPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        activeSlugs={mcps}
        onAddStrand={(slug: string) => {
          setMcps((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
        }}
      />
    </form>
  );
}
