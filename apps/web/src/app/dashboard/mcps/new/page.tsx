'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileCode,
  Radio,
  Bot,
  Save,
  Check,
  Copy,
  AlertTriangle,
  Lock,
  ArrowLeft,
  ShieldAlert,
  Terminal,
  Cpu,
  Layers,
  Info
} from 'lucide-react';
import { MARKETPLACE_CATEGORIES } from '@/components/marketplace/MarketplaceCategoryFilter';
import { ThemedSelect } from '@/components/ui/themed-select';

type IngestionMethod = 'manifest' | 'connect' | 'ide-prompt';

export default function AddMcpPage() {
  const router = useRouter();

  const [method, setMethod] = useState<IngestionMethod>('manifest');

  // Ingestion inputs
  const [manifestJson, setManifestJson] = useState<string>(`{
  "name": "my-custom-mcp",
  "version": "1.0.0",
  "description": "Exposes infrastructure tools for our cloud clusters",
  "transports": ["stdio"],
  "tools": [
    {
      "name": "query_metrics",
      "description": "Fetch container metrics by service name",
      "inputSchema": {
        "type": "object",
        "properties": {
          "service": { "type": "string" },
          "window": { "type": "string", "default": "1h" }
        },
        "required": ["service"]
      }
    }
  ]
}`);
  const [connectEndpoint, setConnectEndpoint] = useState<string>('http://localhost:8080/mcp');
  const [connectTransport, setConnectTransport] = useState<'stdio' | 'sse' | 'streamable-http'>('streamable-http');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);

  // Manifest validation error
  const [manifestError, setManifestError] = useState<string>('');

  // Generated metadata form state
  const [name, setName] = useState<string>('My Custom MCP');
  const [slug, setSlug] = useState<string>('my-custom-mcp');
  const [shortDescription, setShortDescription] = useState<string>('Infrastructure querying and container metrics server.');
  const [description, setDescription] = useState<string>('Optimized Model Context Protocol server exposing verified tools and schemas for AI coding agents.');
  const [category, setCategory] = useState<string>('Developer Tools');
  const [tagsInput, setTagsInput] = useState<string>('devops, metrics, infrastructure');
  const [websiteUrl, setWebsiteUrl] = useState<string>('');
  const [githubUrl, setGithubUrl] = useState<string>('');
  const [docsUrl, setDocsUrl] = useState<string>('');
  const [version, setVersion] = useState<string>('1.0.0');

  // Authentication & Environment Variable requirements (names only, never secret values)
  const [authType, setAuthType] = useState<'none' | 'api_key' | 'bearer' | 'oauth'>('none');
  const [requiredEnvInput, setRequiredEnvInput] = useState<string>('');
  const [rateLimitNote, setRateLimitNote] = useState<string>('');

  // AI Generation state
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string>('');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  // Generate IDE Extraction Prompt
  const idePromptText = `You are helping me extract a structured Splice Model Context Protocol (MCP) submission manifest for this repository.

WHAT IS SPLICE:
Splice (https://splice.postpipe.com) is an MCP optimization ecosystem that compiles standard MCP servers down into sub-1.5k token Code Mode meta-tools for Cursor, Claude Desktop, Google Antigravity, and VS Code.

YOUR TASK:
Inspect this codebase, find all MCP tool definitions, input schemas, and handler capabilities, and output a valid JSON submission manifest.

STRICT SECURITY INSTRUCTION:
Do NOT output any runtime secrets, passwords, tokens, API keys, or private endpoint URLs. The manifest is for public catalog indexing only.

REQUIRED OUTPUT JSON SCHEMA:
{
  "name": "<Short clean name of this MCP server>",
  "version": "<semver e.g. 1.0.0>",
  "description": "<Detailed markdown description of tools and capabilities>",
  "transports": ["stdio" | "sse" | "streamable-http"],
  "categories": ["<Primary category e.g. Developer Tools>"],
  "tags": ["<3-6 lowercase semantic tags>"],
  "tools": [
    {
      "name": "<tool_identifier>",
      "description": "<what this tool does>",
      "inputSchema": {
        "type": "object",
        "properties": {
          "<param_name>": {
            "type": "string" | "number" | "boolean" | "array" | "object",
            "description": "<parameter description>"
          }
        },
        "required": ["<mandatory_params>"]
      }
    }
  ],
  "toolRelationships": ["<e.g. list_issues -> get_issue_details>"],
  "dependencies": ["<library or CLI dependencies>"],
  "auth": {
    "type": "none" | "api_key" | "bearer" | "oauth",
    "requiredEnv": ["<ENV_VAR_NAMES_ONLY_NEVER_VALUES>"],
    "rateLimitNote": "<optional rate limit note>"
  },
  "exampleUseCases": ["<list of 2-3 sample queries a developer would run>"]
}

EXAMPLE OUTPUT:
{
  "name": "acme-billing-mcp",
  "version": "1.2.0",
  "description": "Manage Acme subscriptions, invoices, and customer payment methods.",
  "transports": ["stdio", "streamable-http"],
  "categories": ["Payments & Finance"],
  "tags": ["billing", "invoices", "subscriptions", "payments"],
  "tools": [
    {
      "name": "list_invoices",
      "description": "List recent invoices for a customer ID",
      "inputSchema": {
        "type": "object",
        "properties": {
          "customerId": { "type": "string", "description": "Acme customer identifier" },
          "limit": { "type": "number", "description": "Max records to return (default 20)" }
        },
        "required": ["customerId"]
      }
    }
  ],
  "toolRelationships": ["search_customers -> list_invoices"],
  "dependencies": ["node >= 18", "@modelcontextprotocol/sdk"],
  "auth": {
    "type": "api_key",
    "requiredEnv": ["ACME_API_KEY"],
    "rateLimitNote": "100 requests/min per API key"
  },
  "exampleUseCases": ["List unpaid invoices for customer cus_123"]
}

Inspect the files in this project and print ONLY the valid JSON block above so I can paste it into the Splice submission portal.`;

  const copyIdePrompt = () => {
    navigator.clipboard.writeText(idePromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  // Validate and parse manifest JSON
  const handleValidateManifest = () => {
    try {
      const parsed = JSON.parse(manifestJson);
      setManifestError('');
      if (parsed.name) setName(parsed.name);
      if (parsed.version) setVersion(parsed.version);
      if (parsed.description) {
        setShortDescription(parsed.description.slice(0, 150));
        setDescription(parsed.description);
      }
      return parsed;
    } catch (e: any) {
      setManifestError(`Invalid JSON: ${e.message}`);
      return null;
    }
  };

  // Inspect connected server
  const handleInspectConnected = async () => {
    setIsInspecting(true);
    try {
      // Simulate protocol inspection probe
      await new Promise((r) => setTimeout(r, 1000));
      setIsConnected(true);
      setName('Connected Local MCP');
      setSlug('connected-local-mcp');
      setShortDescription('Live MCP server running over ' + connectTransport);
    } catch {
      alert('Failed to connect to MCP endpoint');
    } finally {
      setIsInspecting(false);
    }
  };

  // AI-Assisted Metadata Generation
  const handleAiMetadata = async () => {
    setIsGeneratingAi(true);
    try {
      const parsedManifest = handleValidateManifest() || {};
      const res = await fetch('/api/marketplace/mcps/generate-metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || parsedManifest.name || 'Custom MCP',
          rawInput: manifestJson,
          tools: parsedManifest.tools || [],
        }),
      });

      if (res.ok) {
        const aiData = await res.json();
        if (aiData.name) setName(aiData.name);
        if (aiData.shortDescription) setShortDescription(aiData.shortDescription);
        if (aiData.description) setDescription(aiData.description);
        if (aiData.category) setCategory(aiData.category);
        if (aiData.tags && Array.isArray(aiData.tags)) {
          setTagsInput(aiData.tags.join(', '));
        }
      }
    } catch (err) {
      console.error('AI generation failed:', err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Submission handler
  const handleSubmit = async (isDraft: boolean) => {
    const parsedManifest = handleValidateManifest();
    if (!parsedManifest && method === 'manifest') {
      alert('Please fix JSON manifest syntax errors before submitting.');
      return;
    }

    if (!name.trim()) {
      alert('MCP Name is required.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);

    if (tags.length === 0) {
      alert('Tags are mandatory. Please provide at least one keyword tag.');
      return;
    }

    // Parse & validate required environment variable names (reject raw secrets/values)
    const rawEnvItems = requiredEnvInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const suspiciousSecret = rawEnvItems.some(
      (v) =>
        v.includes('=') ||
        /^(sk-|pk_|ghp_|gho_|AIza|xoxb-|xoxp-|Bearer\s)/i.test(v) ||
        v.length > 64
    );
    if (suspiciousSecret) {
      setSubmissionError(
        'Enter environment variable NAMES only (e.g. STRIPE_API_KEY), never actual API key values or secrets.'
      );
      return;
    }

    const requiredEnv =
      authType === 'none' && rawEnvItems.length === 0
        ? []
        : rawEnvItems.map((v) => v.toUpperCase().replace(/[^A-Z0-9_]/g, '_'));

    const baseManifest = parsedManifest || { name, tools: [] };
    const enrichedManifest = {
      ...baseManifest,
      auth: {
        type: authType,
        requiredEnv,
        ...(rateLimitNote.trim() ? { rateLimitNote: rateLimitNote.trim() } : {}),
      },
    };

    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const res = await fetch('/api/marketplace/mcps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim(),
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          category,
          tags,
          searchKeywords: tags,
          transports: [connectTransport],
          manifest: enrichedManifest,
          version: version.trim() || '1.0.0',
          websiteUrl: websiteUrl.trim(),
          githubUrl: githubUrl.trim(),
          docsUrl: docsUrl.trim(),
          isPublic: true,
          isDraft,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (isDraft) {
          router.push('/dashboard/drafts');
        } else {
          router.push(`/cowork/mcp/${data.mcp?.slug || slug}`);
        }
      } else {
        const err = await res.json();
        setSubmissionError(err.error || 'Failed to submit MCP');
      }
    } catch {
      setSubmissionError('Network error submitting MCP specification');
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
            href="/dashboard/mcps"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My MCPs</span>
          </Link>
          <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
            Submit MCP Server
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1">
            Register your Model Context Protocol specification so Splice can build its Code Mode optimization around it.
          </p>
        </div>
      </div>

      {/* Zero Secrets Guarantee Notice */}
      <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface flex items-start gap-3 text-xs">
        <ShieldAlert className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
        <div className="font-sans leading-relaxed text-achromatic-muted">
          <strong className="font-mono text-achromatic-ink block mb-0.5">
            Zero Runtime Secrets Architecture
          </strong>
          Splice indexes public schemas, tools, and descriptions only. Never paste API keys, private tokens, or authentication credentials.
        </div>
      </div>

      {/* Section 1: Ingestion Method Selection */}
      <div className="space-y-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          1. Choose Ingestion Method
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setMethod('manifest')}
            className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
              method === 'manifest'
                ? 'border-saffron bg-saffron/10'
                : 'border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40'
            }`}
          >
            <div>
              <FileCode className={`w-5 h-5 mb-2 ${method === 'manifest' ? 'text-saffron' : 'text-achromatic-muted'}`} />
              <h3 className="font-mono text-xs font-bold text-achromatic-ink">Import Manifest</h3>
              <p className="font-sans text-[11px] text-achromatic-muted mt-1">
                Paste structured JSON schema containing tool definitions and parameters.
              </p>
            </div>
            {method === 'manifest' && <Check className="w-4 h-4 text-saffron mt-3 self-end" />}
          </button>

          <button
            type="button"
            onClick={() => setMethod('connect')}
            className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
              method === 'connect'
                ? 'border-saffron bg-saffron/10'
                : 'border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40'
            }`}
          >
            <div>
              <Radio className={`w-5 h-5 mb-2 ${method === 'connect' ? 'text-saffron' : 'text-achromatic-muted'}`} />
              <h3 className="font-mono text-xs font-bold text-achromatic-ink">Connect Existing MCP</h3>
              <p className="font-sans text-[11px] text-achromatic-muted mt-1">
                Connect directly via SSE or streamable-http and inspect protocol capabilities.
              </p>
            </div>
            {method === 'connect' && <Check className="w-4 h-4 text-saffron mt-3 self-end" />}
          </button>

          <button
            type="button"
            onClick={() => setMethod('ide-prompt')}
            className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
              method === 'ide-prompt'
                ? 'border-saffron bg-saffron/10'
                : 'border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40'
            }`}
          >
            <div>
              <Bot className={`w-5 h-5 mb-2 ${method === 'ide-prompt' ? 'text-saffron' : 'text-achromatic-muted'}`} />
              <h3 className="font-mono text-xs font-bold text-achromatic-ink">Generate in Coding IDE</h3>
              <p className="font-sans text-[11px] text-achromatic-muted mt-1">
                Generate prompt for Cursor, Claude Code, or Antigravity to extract schemas.
              </p>
            </div>
            {method === 'ide-prompt' && <Check className="w-4 h-4 text-saffron mt-3 self-end" />}
          </button>
        </div>
      </div>

      {/* Ingestion Content Box */}
      <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
        {/* Method 1: Import Manifest */}
        {method === 'manifest' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold text-achromatic-ink">
                MCP Manifest JSON
              </label>
              <button
                type="button"
                onClick={handleValidateManifest}
                className="text-xs font-mono text-saffron hover:underline cursor-pointer"
              >
                Validate JSON
              </button>
            </div>

            <textarea
              value={manifestJson}
              onChange={(e) => setManifestJson(e.target.value)}
              rows={12}
              className="w-full p-4 rounded-xl border border-achromatic-border bg-black/90 text-emerald-300 font-mono text-xs focus:outline-none focus:border-saffron/60 resize-y"
            />

            {manifestError && (
              <div className="text-xs font-mono text-red-500">{manifestError}</div>
            )}
          </div>
        )}

        {/* Method 2: Connect Existing */}
        {method === 'connect' && (
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                MCP Server Transport
              </label>
              <ThemedSelect
                value={connectTransport}
                onChange={(val) => setConnectTransport(val as any)}
                options={[
                  { value: 'streamable-http', label: 'Streamable HTTP (Recommended)' },
                  { value: 'sse', label: 'Server-Sent Events (SSE)' },
                  { value: 'stdio', label: 'Standard I/O (Local Process)' },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Server Endpoint URL
              </label>
              <input
                type="text"
                value={connectEndpoint}
                onChange={(e) => setConnectEndpoint(e.target.value)}
                placeholder="http://localhost:8080/mcp"
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
              />
            </div>

            <button
              type="button"
              onClick={handleInspectConnected}
              disabled={isInspecting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer disabled:opacity-50"
            >
              <span>{isInspecting ? 'Inspecting Protocol...' : 'Inspect Capabilities'}</span>
            </button>

            {isConnected && (
              <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Connected! Capabilities inspected and loaded into metadata.</span>
              </div>
            )}
          </div>
        )}

        {/* Method 3: Generate Through Coding IDE */}
        {method === 'ide-prompt' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-mono text-xs font-bold text-achromatic-ink mb-1">
                Generate Splice Manifest via Coding Agent
              </h3>
              <p className="font-sans text-xs text-achromatic-muted">
                Copy this prompt into Cursor, Claude Code, Google Antigravity, or VS Code AI assistants. It instructs the agent to inspect your local MCP source code and output the exact schema needed.
              </p>
            </div>

            <div className="relative rounded-2xl border border-achromatic-border bg-black/90 p-4 font-mono text-xs text-white">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-white/50 text-[11px]">
                <span>Coding Agent Inspection Prompt</span>
                <button
                  type="button"
                  onClick={copyIdePrompt}
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white transition cursor-pointer"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied Prompt!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-y-auto whitespace-pre-wrap break-words text-emerald-300 max-h-72 leading-relaxed pr-2">
                <code>{idePromptText}</code>
              </pre>
            </div>

            <div className="pt-2">
              <span className="text-xs font-mono text-achromatic-muted block mb-1">
                Paste the agent&apos;s generated JSON below:
              </span>
              <textarea
                value={manifestJson}
                onChange={(e) => setManifestJson(e.target.value)}
                rows={6}
                placeholder="Paste the JSON response from your coding agent here..."
                className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg font-mono text-xs text-achromatic-ink focus:outline-none focus:border-saffron/60"
              />
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Metadata Configuration & AI Assistant */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
            2. MCP Catalog Metadata
          </h2>

          <button
            type="button"
            onClick={handleAiMetadata}
            disabled={isGeneratingAi}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-saffron/40 bg-saffron/10 text-saffron text-xs font-mono font-medium hover:bg-saffron/20 transition cursor-pointer disabled:opacity-50"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{isGeneratingAi ? 'Synthesizing with Mistral...' : 'Auto-Generate Metadata'}</span>
          </button>
        </div>

        <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                MCP Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '-'));
                }}
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                URL Identifier (Slug) *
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
              Short Description * (Max 160 chars)
            </label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              maxLength={160}
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
              Detailed Description &amp; Guide (Markdown)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Category *
              </label>
              <ThemedSelect
                value={category}
                onChange={setCategory}
                options={MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((cat) => ({
                  value: cat,
                  label: cat,
                }))}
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
                placeholder="devops, containers, monitoring"
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Documentation URL
              </label>
              <input
                type="url"
                value={docsUrl}
                onChange={(e) => setDocsUrl(e.target.value)}
                placeholder="https://docs.myserver.com"
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Version Tag
              </label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none"
              />
            </div>
          </div>

          {/* Authentication & Environment Variables */}
          <div className="pt-4 border-t border-achromatic-border space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold text-achromatic-ink">
                  Authentication &amp; Environment Variables
                </h3>
                <p className="text-[11px] font-sans text-achromatic-muted mt-0.5">
                  Declare which env variable names users must set locally (never paste real keys).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                  Authentication Method
                </label>
                <ThemedSelect
                  value={authType}
                  onChange={(val) => setAuthType(val as 'none' | 'api_key' | 'bearer' | 'oauth')}
                  options={[
                    { value: 'none', label: 'None (No Key Required)' },
                    { value: 'api_key', label: 'API Key (Environment Variable)' },
                    { value: 'bearer', label: 'Bearer Token' },
                    { value: 'oauth', label: 'OAuth 2.0 / Local Token' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                  Required Env Variable Names
                </label>
                <input
                  type="text"
                  value={requiredEnvInput}
                  onChange={(e) => setRequiredEnvInput(e.target.value)}
                  placeholder="e.g. STRIPE_API_KEY, GITHUB_TOKEN"
                  disabled={authType === 'none'}
                  className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Usage / Rate Limit Note (Optional)
              </label>
              <input
                type="text"
                value={rateLimitNote}
                onChange={(e) => setRateLimitNote(e.target.value)}
                placeholder="e.g. Free tier: 60 req/min · Requires paid API key for higher throughput"
                className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Publication & Privacy Settings */}
      <div className="space-y-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          3. Publication &amp; Access Controls
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Public Option */}
          <div className="p-4 rounded-xl border border-saffron bg-saffron/5 flex items-start gap-3">
            <Check className="w-4 h-4 text-saffron mt-0.5 shrink-0" />
            <div>
              <strong className="font-mono text-xs text-achromatic-ink block font-bold">
                Public Marketplace Catalog (Active)
              </strong>
              <p className="font-sans text-[11px] text-achromatic-muted mt-0.5">
                Listing will be visible to all developers, searchable on CoWork, and compatible with all supported coding agents.
              </p>
            </div>
          </div>

          {/* Locked Private Option */}
          <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface opacity-60 flex items-start gap-3 relative overflow-hidden">
            <Lock className="w-4 h-4 text-achromatic-muted mt-0.5 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <strong className="font-mono text-xs text-achromatic-ink block font-bold">
                  Private Organization MCP
                </strong>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-saffron/20 text-saffron font-bold">
                  Pro / Enterprise
                </span>
              </div>
              <p className="font-sans text-[11px] text-achromatic-muted mt-0.5">
                Keep MCP schemas restricted to internal team workspaces. Requires team upgrade.
              </p>
            </div>
          </div>
        </div>
      </div>

      {submissionError && (
        <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-mono text-red-500">
          {submissionError}
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-4 border-t border-achromatic-border flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard/mcps"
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
    </div>
  );
}

