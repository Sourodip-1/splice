'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Copy, Terminal } from 'lucide-react';
import {
  buildMcpExtractionPrompt,
  extractJsonObject,
  summarizeSubmission,
  validateMcpSubmission,
  type McpSubmission,
} from '@/lib/mcp-submission';

type Feedback = {
  tone: 'error' | 'success' | 'warning';
  lines: string[];
};

const STEPS = [
  {
    title: 'Copy the prompt',
    body: 'Paste it into Cursor, Claude Code, Gemini CLI or any coding agent.',
  },
  {
    title: 'Paste the JSON',
    body: 'Your agent inspects the server and prints a Splice-ready manifest.',
  },
  {
    title: 'Publish',
    body: 'Validate the manifest, then publish it to the marketplace.',
  },
];

export default function AddMcpPage() {
  const router = useRouter();

  const [jsonText, setJsonText] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [preview, setPreview] = useState<McpSubmission | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [publishedMcp, setPublishedMcp] = useState<{
    name: string;
    slug: string;
    addCommand: string;
    runCommand: string;
  } | null>(null);
  const [copiedCli, setCopiedCli] = useState<'add' | 'run' | 'json' | null>(null);

  const copyCliText = async (text: string, kind: 'add' | 'run' | 'json') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCli(kind);
      setTimeout(() => setCopiedCli(null), 1800);
    } catch {
      // ignore
    }
  };

  const extractionPrompt = useMemo(() => buildMcpExtractionPrompt(), []);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(extractionPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setFeedback({ tone: 'error', lines: ['Could not access the clipboard. Select the prompt manually.'] });
    }
  };

  const parseAndValidate = (text: string): { submission: McpSubmission | null; errors: string[] } => {
    const extracted = extractJsonObject(text);
    if (!extracted.ok) {
      return { submission: null, errors: [extracted.error] };
    }

    const candidate = { ...(extracted.value as Record<string, unknown>) };
    if (logoUrl.trim()) {
      candidate.logoUrl = logoUrl.trim();
    }

    const validation = validateMcpSubmission(candidate);
    if (!validation.ok || !validation.value) {
      return { submission: null, errors: validation.errors };
    }
    return { submission: validation.value, errors: [] };
  };

  const handleValidate = () => {
    if (!jsonText.trim()) {
      setPreview(null);
      setFeedback({ tone: 'error', lines: ['Paste the manifest your agent generated first.'] });
      return;
    }

    const { submission, errors } = parseAndValidate(jsonText);
    if (!submission) {
      setPreview(null);
      setFeedback({ tone: 'error', lines: errors });
      return;
    }

    setPreview(submission);
    setFeedback({
      tone: 'success',
      lines: ['Valid Splice manifest.', ...summarizeSubmission(submission)],
    });
  };

  const handleGenerateWithAi = async () => {
    if (!jsonText.trim()) {
      setFeedback({
        tone: 'error',
        lines: ['Paste the MCP JSON (or a description of your server) before generating it with AI.'],
      });
      return;
    }

    setIsGenerating(true);
    setFeedback(null);
    setPreview(null);

    try {
      const extracted = extractJsonObject(jsonText);
      const parsed = (extracted.ok ? (extracted.value as Record<string, unknown>) : {}) as Record<
        string,
        any
      >;
      const manifest = (parsed?.manifest || {}) as Record<string, any>;
      const tools = Array.isArray(manifest.tools)
        ? manifest.tools
        : Array.isArray(parsed?.tools)
          ? parsed.tools
          : [];

      const res = await fetch('/api/marketplace/mcps/generate-metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: typeof parsed?.name === 'string' ? parsed.name : '',
          rawInput: jsonText,
          tools,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setFeedback({
          tone: 'error',
          lines: [
            data?.error || 'AI generation failed.',
            ...(Array.isArray(data?.details) ? data.details : []),
          ].filter(Boolean) as string[],
        });
        return;
      }

      const submission = data?.submission;
      if (!submission) {
        setFeedback({ tone: 'error', lines: ['AI generation returned no submission data.'] });
        return;
      }

      setJsonText(JSON.stringify(submission, null, 2));
      setPreview(submission);
      setFeedback({
        tone: 'success',
        lines: [
          'Mistral generated this manifest. Review it, edit if needed, then publish.',
          ...summarizeSubmission(submission),
        ],
      });
    } catch {
      setFeedback({ tone: 'error', lines: ['Network error while generating with AI. Please retry.'] });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async () => {
    if (!jsonText.trim()) {
      setFeedback({ tone: 'error', lines: ['Paste the MCP JSON before publishing.'] });
      return;
    }

    const { submission, errors } = parseAndValidate(jsonText);
    if (!submission) {
      setPreview(null);
      setFeedback({ tone: 'error', lines: errors });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/marketplace/mcps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submission,
          logoUrl: logoUrl.trim() || submission.logoUrl || '',
          isPublic: true,
          isDraft: false,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setFeedback({
          tone: 'error',
          lines: [
            data?.error || 'Failed to publish the MCP server.',
            ...(Array.isArray(data?.details) ? data.details : []),
          ].filter(Boolean) as string[],
        });
        return;
      }

      const stored = data?.mcp;
      const finalSlug = stored?.slug || submission.slug;
      const addCommand = data?.cliInjection?.addCommand || `npx @splice-mcp/splice add ${finalSlug}`;
      const runCommand = data?.cliInjection?.runCommand || `npx @splice-mcp/splice run ${finalSlug}`;

      setPublishedMcp({
        name: stored?.name || submission.name,
        slug: finalSlug,
        addCommand,
        runCommand,
      });
      setFeedback({
        tone: 'success',
        lines: [
          `Published "${stored?.name || submission.name}".`,
          stored?.slug && stored.slug !== submission.slug
            ? `Stored under slug "${stored.slug}" because that slug was already taken.`
            : `Live at /cowork/mcp/${finalSlug} and indexed in /store.`,
        ],
      });
    } catch {
      setFeedback({ tone: 'error', lines: ['Network error while publishing the MCP server.'] });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-16">
      <Link
        href="/dashboard/mcps"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-achromatic-muted hover:text-achromatic-ink transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>My MCP servers</span>
      </Link>

      <div className="mt-4 mb-8">
        <h1 className="font-editorial text-3xl text-achromatic-ink tracking-[-0.03em]">
          Add your MCP
        </h1>
        <p className="mt-2 text-sm text-achromatic-muted max-w-xl leading-relaxed">
          Publish a Model Context Protocol server to the Splice marketplace. Your coding agent
          writes the manifest for you — you just review and publish it.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 mb-8">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-achromatic-border bg-achromatic-surface text-[11px] font-medium text-achromatic-muted">
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-achromatic-ink">{step.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-achromatic-muted">
                {step.body}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-achromatic-border bg-achromatic-surface">
        {/* Step 1 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
          <div className="min-w-0">
            <h2 className="text-sm font-medium text-achromatic-ink">AI extraction prompt</h2>
            <p className="mt-1 text-xs text-achromatic-muted leading-relaxed">
              Inspects your server implementation and returns a structured Splice manifest.
            </p>
          </div>
          <button
            type="button"
            onClick={copyPrompt}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-achromatic-border bg-achromatic-bg px-3.5 py-2 text-xs font-medium text-achromatic-ink transition hover:border-achromatic-ink/40 hover:bg-achromatic-elevated cursor-pointer"
          >
            {copiedPrompt ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-achromatic-muted" />
            )}
            <span>{copiedPrompt ? 'Copied' : 'Copy prompt'}</span>
          </button>
        </div>

        <div className="border-t border-achromatic-border" />

        {/* Step 2 */}
        <div className="p-5">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="mcp-json" className="text-sm font-medium text-achromatic-ink">
              MCP manifest
            </label>
            {preview && (
              <span className="font-mono text-[11px] text-achromatic-muted">
                {preview.manifest.tools?.length ?? 0}{' '}
                {preview.manifest.tools?.length === 1 ? 'tool' : 'tools'} ·{' '}
                {preview.transports.join(', ')}
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-achromatic-muted">
            Paste the JSON your coding agent returned.
          </p>

          <textarea
            id="mcp-json"
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            rows={14}
            spellCheck={false}
            placeholder={'{\n  "name": "my-custom-mcp",\n  "manifest": {\n    "tools": []\n  }\n}'}
            className="mt-3 w-full rounded-xl border border-achromatic-border bg-achromatic-bg p-4 font-mono text-xs leading-relaxed text-achromatic-ink placeholder:text-achromatic-muted/70 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/15 resize-y"
          />

          {feedback && (
            <div
              role="status"
              className={`mt-3 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
                feedback.tone === 'error'
                  ? 'border-red-500/25 bg-red-500/[0.06] text-red-600'
                  : feedback.tone === 'warning'
                    ? 'border-amber-500/25 bg-amber-500/[0.06] text-amber-700'
                    : 'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-700'
              }`}
            >
              {feedback.lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          )}

          {preview && !publishedMcp && (
            <div className="mt-3 rounded-xl border border-achromatic-border bg-achromatic-bg p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-achromatic-muted">
                <Terminal className="h-3.5 w-3.5" />
                <span>Generated CLI Injection Preview</span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-achromatic-border bg-achromatic-surface px-3 py-2 font-mono text-xs text-achromatic-ink">
                <span className="truncate">npx @splice-mcp/splice add {preview.slug}</span>
                <button
                  type="button"
                  onClick={() => copyCliText(`npx @splice-mcp/splice add ${preview.slug}`, 'add')}
                  className="shrink-0 text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
                  aria-label="Copy add command"
                >
                  {copiedCli === 'add' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          )}

          {publishedMcp && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-achromatic-bg p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-achromatic-ink">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Published — CLI Injection Ready</span>
                </div>
                <span className="font-mono text-[11px] text-achromatic-muted">/{publishedMcp.slug}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-achromatic-border bg-achromatic-surface px-3 py-2 font-mono text-xs text-achromatic-ink">
                  <span className="truncate">$ {publishedMcp.addCommand}</span>
                  <button
                    type="button"
                    onClick={() => copyCliText(publishedMcp.addCommand, 'add')}
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
                  >
                    {copiedCli === 'add' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedCli === 'add' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="relative rounded-lg border border-achromatic-border bg-achromatic-surface p-3 font-mono text-[11px] text-achromatic-muted">
                  <button
                    type="button"
                    onClick={() =>
                      copyCliText(
                        JSON.stringify(
                          {
                            mcpServers: {
                              [publishedMcp.slug]: {
                                command: 'npx',
                                args: ['-y', '@splice-mcp/splice', 'run', publishedMcp.slug],
                              },
                            },
                          },
                          null,
                          2
                        ),
                        'json'
                      )
                    }
                    className="absolute top-2 right-2 inline-flex items-center gap-1 rounded border border-achromatic-border bg-achromatic-bg px-2 py-0.5 text-[10px] text-achromatic-muted hover:text-achromatic-ink cursor-pointer"
                  >
                    {copiedCli === 'json' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedCli === 'json' ? 'Copied' : 'Copy mcp.json'}</span>
                  </button>
                  <pre className="overflow-x-auto pr-20">{JSON.stringify(
                    {
                      mcpServers: {
                        [publishedMcp.slug]: {
                          command: 'npx',
                          args: ['-y', '@splice-mcp/splice', 'run', publishedMcp.slug],
                        },
                      },
                    },
                    null,
                    2
                  )}</pre>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Link
                  href={`/cowork/mcp/${publishedMcp.slug}`}
                  className="inline-flex h-8 items-center rounded-md bg-achromatic-ink px-3 text-xs font-medium text-achromatic-bg hover:opacity-90"
                >
                  View MCP Page
                </Link>
                <Link
                  href="/store"
                  className="inline-flex h-8 items-center rounded-md border border-achromatic-border bg-achromatic-surface px-3 text-xs font-medium text-achromatic-ink hover:bg-achromatic-elevated"
                >
                  Browse Store
                </Link>
                <Link
                  href="/dashboard/bundles/new"
                  className="inline-flex h-8 items-center rounded-md border border-achromatic-border bg-achromatic-surface px-3 text-xs font-medium text-achromatic-ink hover:bg-achromatic-elevated"
                >
                  Add to Bundle
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-achromatic-border" />

        {/* Step 3 */}
        <div className="p-5">
          <label htmlFor="mcp-logo-url" className="text-sm font-medium text-achromatic-ink">
            Logo image URL{' '}
            <span className="font-normal text-achromatic-muted">(optional)</span>
          </label>
          <p className="mt-1 text-xs text-achromatic-muted">
            Paste a publicly hosted image address. Splice never uploads or proxies images.
          </p>
          <input
            id="mcp-logo-url"
            type="url"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://example.com/logo.png"
            className="mt-3 w-full rounded-lg border border-achromatic-border bg-achromatic-bg px-3.5 py-2.5 font-mono text-xs text-achromatic-ink placeholder:text-achromatic-muted/70 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/15"
          />
        </div>

        <div className="border-t border-achromatic-border bg-achromatic-bg/60 rounded-b-2xl px-5 py-4">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleGenerateWithAi}
              disabled={isGenerating}
              className="text-left text-xs font-medium text-achromatic-muted transition hover:text-achromatic-ink disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? 'Generating with Mistral…' : 'Generate with AI'}
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleValidate}
                className="rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 py-2 text-xs font-medium text-achromatic-ink transition hover:border-achromatic-ink/40 hover:bg-achromatic-elevated cursor-pointer"
              >
                Validate JSON
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="rounded-lg bg-saffron px-4 py-2 text-xs font-medium text-white transition hover:bg-saffron-hover disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? 'Publishing…' : 'Publish MCP'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
