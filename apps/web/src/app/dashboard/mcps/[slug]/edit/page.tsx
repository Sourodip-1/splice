'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save, AlertCircle, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { SpliceLoader } from '@/components/SpliceLoader';
import { ThemedSelect } from '@/components/ui/themed-select';
import { MARKETPLACE_CATEGORIES } from '@/components/marketplace/MarketplaceCategoryFilter';

const CATEGORY_OPTIONS = MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((c) => ({
  value: c,
  label: c,
}));

export default function EditMcpPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const [ownerId, setOwnerId] = useState('');
  const [name, setName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Developer Tools');
  const [version, setVersion] = useState('1.0.0');
  const [githubUrl, setGithubUrl] = useState('');
  const [docsUrl, setDocsUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [isDraft, setIsDraft] = useState(false);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/marketplace/mcps/${slug}`);
        if (!res.ok) {
          setError('MCP server not found.');
          return;
        }
        const data = await res.json();
        const m = data.mcp;
        setOwnerId(m.userId || '');
        setName(m.name || '');
        setShortDescription(m.shortDescription || '');
        setDescription(m.description || '');
        setCategory(m.category || 'Developer Tools');
        setVersion(m.version || '1.0.0');
        setGithubUrl(m.githubUrl || '');
        setDocsUrl(m.docsUrl || '');
        setWebsiteUrl(m.websiteUrl || '');
        setLogoUrl(m.logoUrl || '');
        setTagsText(Array.isArray(m.tags) ? m.tags.join(', ') : '');
        setIsDraft(Boolean(m.isDraft));
      } catch {
        setError('Failed to load MCP details.');
      } finally {
        setIsLoading(false);
      }
    }
    if (slug) load();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }

    setIsSaving(true);
    setError('');
    setSavedNotice('');
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await fetch(`/api/marketplace/mcps/${slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          category,
          version: version.trim() || '1.0.0',
          githubUrl: githubUrl.trim(),
          docsUrl: docsUrl.trim(),
          websiteUrl: websiteUrl.trim(),
          logoUrl: logoUrl.trim(),
          tags,
          isDraft,
          isPublic: !isDraft,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to save changes.');
        return;
      }

      setSavedNotice('Changes saved.');
      setTimeout(() => {
        router.push('/dashboard/mcps');
      }, 650);
    } catch {
      setError('Failed to update MCP server.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <SpliceLoader className="w-8 h-8" />
        <span className="font-sans text-xs text-achromatic-muted">Loading MCP specification...</span>
      </div>
    );
  }

  if (user && ownerId && user.id !== ownerId) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
        <h1 className="font-editorial text-2xl text-achromatic-ink">Unauthorized</h1>
        <p className="font-sans text-xs text-achromatic-muted">
          You can only edit MCP servers you published.
        </p>
        <Link href="/dashboard/mcps" className="text-xs font-sans text-saffron hover:underline">
          Back to My MCP Servers
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6 pb-16">
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-achromatic-border">
        <div>
          <Link
            href="/dashboard/mcps"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-achromatic-muted hover:text-achromatic-ink transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My MCP Servers</span>
          </Link>
          <h1 className="font-editorial text-3xl text-achromatic-ink font-semibold tracking-[-0.03em]">
            Edit MCP Server
          </h1>
          <p className="font-mono text-xs text-achromatic-muted mt-1">/{slug}</p>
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

      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Server Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              placeholder="1.0.0"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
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
            <p className="mt-1.5 font-sans text-[11px] text-achromatic-muted">
              Paste a publicly hosted image address. Splice never uploads or proxies images.
            </p>
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="payments, webhooks, api"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
            Short Summary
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
            Description & Documentation
          </label>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              GitHub URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Docs URL
            </label>
            <input
              type="url"
              value={docsUrl}
              onChange={(e) => setDocsUrl(e.target.value)}
              placeholder="https://docs..."
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-achromatic-muted mb-1.5">
              Website URL
            </label>
            <input
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://..."
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg font-sans text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isDraft}
            onChange={(e) => setIsDraft(e.target.checked)}
            className="rounded border-achromatic-border accent-[#EA580C]"
          />
          <span className="font-sans text-xs text-achromatic-ink">
            Save as private draft (unlisted from public catalog)
          </span>
        </label>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link
          href="/dashboard/mcps"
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
    </form>
  );
}

