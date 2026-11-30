'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Copy, Check } from 'lucide-react';
import { ContentSlider, TOCItem } from '@/components/ui/content-slider';
import TokenCalculator from '@/components/TokenCalculator';

const TOC_ITEMS: TOCItem[] = [
  { id: 'overview', label: 'Overview', level: 1 },
  { id: 'code-mode', label: 'Code Mode Architecture', level: 1 },
  { id: 'three-primitives', label: 'search, describe, execute', level: 2 },
  { id: 'comparison', label: 'Token Diet Comparison', level: 1 },
  { id: 'cli', label: 'CLI Reference', level: 1 },
  { id: 'cli-commands', label: 'Core Commands', level: 2 },
  { id: 'ide-setup', label: 'IDE Integration', level: 1 },
  { id: 'auth-env', label: 'Auth & Environment Variables', level: 1 },
  { id: 'store-cowork', label: 'MCP Store & CoWork', level: 1 },
  { id: 'publishing-mcps', label: 'Publishing MCPs', level: 1 },
  { id: 'creating-bundles', label: 'CoWork Bundles & Splice Loom', level: 1 },
];

function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-achromatic-border bg-achromatic-surface overflow-hidden">
      {label && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-achromatic-border text-[11px] font-mono text-achromatic-muted">
          <span>{label}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 hover:text-achromatic-ink transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      )}
      <pre className="p-4 overflow-x-auto text-xs font-mono text-achromatic-ink leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const [activeId, setActiveId] = useState<string>('overview');

  useEffect(() => {
    const sectionIds = TOC_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectSection = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-6xl mx-auto px-6 pt-10 sm:pt-14">
        {/* Minimal Page Header */}
        <header className="pb-8 border-b border-achromatic-border">
          <p className="font-mono text-xs uppercase tracking-widest text-saffron font-semibold">
            Documentation
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink mt-2">
            Splice Reference
          </h1>
          <p className="font-sans text-sm sm:text-base text-achromatic-muted mt-3 max-w-2xl leading-relaxed">
            Everything required to run lean Code Mode MCP servers, configure local credentials, publish servers, and compose CoWork bundles.
          </p>
        </header>

        {/* Two-Column Docs Layout: Left Sticky TOC Slider + Right Content */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* TOC Slider Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <ContentSlider
              title="On this page"
              items={TOC_ITEMS}
              activeId={activeId}
              onSelect={handleSelectSection}
              className="max-w-none"
            />
          </aside>

          {/* Main Documentation Body */}
          <main className="lg:col-span-8 space-y-14 max-w-none">
            {/* 1. Overview */}
            <section id="overview" className="scroll-mt-24 space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                Overview
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Standard Model Context Protocol (MCP) servers inject every endpoint schema directly into the model context window. Connecting multiple APIs quickly consumes tens of thousands of tokens per turn before a prompt even begins.
              </p>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Splice compiles OpenAPI specs, community MCPs, and multi-server CoWork bundles into a fixed three-tool Code Mode interface that fits under 380–1,500 tokens while preserving full API discovery and execution.
              </p>
            </section>

            {/* 2. Code Mode Architecture */}
            <section id="code-mode" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                Code Mode Architecture
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Instead of registering hundreds of JSON-RPC tool definitions upfront, every Splice server exposes three deterministic primitives inside an isolated QuickJS runtime.
              </p>

              <div id="three-primitives" className="scroll-mt-24 space-y-3">
                <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-1">
                  <code className="font-mono text-xs font-semibold text-achromatic-ink">search(predicate)</code>
                  <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
                    Filters indexed endpoints or tools using a lightweight JavaScript predicate without loading full parameter schemas.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-1">
                  <code className="font-mono text-xs font-semibold text-achromatic-ink">describe(toolId)</code>
                  <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
                    Returns the exact TypeScript signature and JSON input schema on demand, only for the tool the model intends to call.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-1">
                  <code className="font-mono text-xs font-semibold text-achromatic-ink">execute(toolId, args)</code>
                  <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
                    Runs the operation inside a sandboxed isolate with local environment credentials injected outside the LLM context.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Token Diet Comparison */}
            <section id="comparison" className="scroll-mt-24 pt-8 border-t border-achromatic-border">
              <div id="calculator" className="sr-only" />
              <TokenCalculator />
            </section>

            {/* 3. CLI Reference */}
            <section id="cli" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                CLI Reference
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                The <code className="font-mono text-xs text-achromatic-ink">@splice-mcp/splice</code> CLI pulls Marketplace MCPs, CoWork Bundles, and local OpenAPI specs with zero manual setup.
              </p>

              <CodeBlock
                label="Pull and run any Marketplace MCP or Bundle"
                code={`npx @splice-mcp/splice run google-stitch\nnpx @splice-mcp/splice run fullstack-nextjs-postgres`}
              />

              <div id="cli-commands" className="scroll-mt-24 overflow-x-auto rounded-xl border border-achromatic-border">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-achromatic-border bg-achromatic-surface font-mono text-achromatic-muted">
                      <th className="py-2.5 px-4 font-semibold">Command</th>
                      <th className="py-2.5 px-4 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-achromatic-border font-sans text-achromatic-muted">
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice run &lt;slug&gt;</td>
                      <td className="py-2.5 px-4">Pulls a Marketplace MCP or Bundle and runs it in Code Mode over stdio (or HTTP with <code className="font-mono text-achromatic-ink">-p</code>).</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice add &lt;slug&gt;</td>
                      <td className="py-2.5 px-4">Checks required env variables and prints ready-to-paste config for Cursor, Claude, Antigravity, or VS Code.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice serve &lt;spec&gt;</td>
                      <td className="py-2.5 px-4">Compiles a local or remote OpenAPI JSON/YAML spec into a 3-tool HTTP MCP server.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice wrap &lt;cmd&gt;</td>
                      <td className="py-2.5 px-4">Wraps any third-party stdio MCP process into a 380-token Code Mode proxy.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice cowork &lt;target&gt;</td>
                      <td className="py-2.5 px-4">Braids multiple comma-separated MCP slugs or a CoWork bundle ID into one unified server.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice list --marketplace</td>
                      <td className="py-2.5 px-4">Lists live Marketplace Bundles and MCP servers from the registry.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono text-achromatic-ink whitespace-nowrap">splice calc &lt;spec&gt;</td>
                      <td className="py-2.5 px-4">Reports token savings comparing raw OpenAPI schemas against Splice Code Mode.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 4. IDE Integration */}
            <section id="ide-setup" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                IDE Integration
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Add any MCP or Bundle to Cursor, Claude Desktop, Google Antigravity, or VS Code. Generate client-specific JSON directly from any item page or via <code className="font-mono text-xs text-achromatic-ink">splice add</code>.
              </p>

              <CodeBlock
                label=".cursor/mcp.json or claude_desktop_config.json"
                code={`{\n  "mcpServers": {\n    "fullstack-nextjs-postgres": {\n      "command": "npx",\n      "args": ["-y", "@splice-mcp/splice", "run", "fullstack-nextjs-postgres"],\n      "env": {\n        "GITHUB_TOKEN": "\${GITHUB_TOKEN}",\n        "DATABASE_URL": "\${DATABASE_URL}"\n      }\n    }\n  }\n}`}
              />

              <CodeBlock
                label="Generate config from terminal"
                code={`npx @splice-mcp/splice add fullstack-nextjs-postgres --client antigravity`}
              />
            </section>

            {/* 5. Auth & Environment Variables */}
            <section id="auth-env" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                Authentication &amp; Environment Variables
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Splice follows a strict zero-secrets catalog model. Public MCPs and Bundles store only required environment variable names (such as <code className="font-mono text-xs text-achromatic-ink">STRIPE_SECRET_KEY</code> or <code className="font-mono text-xs text-achromatic-ink">GEMINI_API_KEY</code>), never actual key values.
              </p>
              <ul className="space-y-2 text-sm font-sans text-achromatic-muted list-disc pl-5">
                <li>
                  Set required keys in your project <code className="font-mono text-xs text-achromatic-ink">.env</code> / <code className="font-mono text-xs text-achromatic-ink">.env.local</code> or inside your IDE <code className="font-mono text-xs text-achromatic-ink">env</code> block.
                </li>
                <li>
                  The CLI automatically reads local <code className="font-mono text-xs text-achromatic-ink">.env</code> files when running <code className="font-mono text-xs text-achromatic-ink">splice run</code> and alerts you on <code className="font-mono text-xs text-achromatic-ink">stderr</code> if any required variables are missing.
                </li>
                <li>
                  Provider rate limits and usage quotas apply to your own local credentials at execution time.
                </li>
              </ul>
            </section>

            {/* 6. MCP Store & CoWork */}
            <section id="store-cowork" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                MCP Store &amp; CoWork Access
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Browsing, inspecting schemas, and copying CLI commands, IDE configs, or AI setup prompts from the{' '}
                <Link href="/store" className="text-achromatic-ink underline underline-offset-4 hover:text-saffron transition">
                  MCP Store
                </Link>{' '}
                and{' '}
                <Link href="/cowork" className="text-achromatic-ink underline underline-offset-4 hover:text-saffron transition">
                  CoWork Marketplace
                </Link>{' '}
                are completely free with no account required.
              </p>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Creating an account unlocks saving items to your library, publishing new MCPs, weaving custom CoWork Bundles, forking public bundles, and posting reviews.
              </p>
            </section>

            {/* 7. Publishing MCPs */}
            <section id="publishing-mcps" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                Publishing MCPs
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                From{' '}
                <Link href="/dashboard/mcps/new" className="text-achromatic-ink underline underline-offset-4 hover:text-saffron transition">
                  Dashboard / Add MCP
                </Link>
                , you can register any MCP server using three methods:
              </p>
              <ul className="space-y-2 text-sm font-sans text-achromatic-muted list-disc pl-5">
                <li>
                  <strong className="text-achromatic-ink font-medium">Import Manifest:</strong> Paste structured JSON containing tool definitions, input schemas, transports, and dependencies.
                </li>
                <li>
                  <strong className="text-achromatic-ink font-medium">Connect Existing MCP:</strong> Inspect capabilities over stdio, SSE, or Streamable HTTP without executing arbitrary tools.
                </li>
                <li>
                  <strong className="text-achromatic-ink font-medium">Generate via Coding IDE:</strong> Copy the built-in extraction prompt into Cursor, Claude Code, or Antigravity to generate a sanitized Splice manifest directly from your codebase.
                </li>
              </ul>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                Always declare authentication methods and variable names under Authentication &amp; Environment Variables. Submissions are checked to reject raw secret values.
              </p>
            </section>

            {/* 8. Creating Bundles & Splice Loom */}
            <section id="creating-bundles" className="scroll-mt-24 pt-8 border-t border-achromatic-border space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-achromatic-ink">
                CoWork Bundles &amp; Splice Loom
              </h2>
              <p className="font-sans text-sm text-achromatic-muted leading-relaxed">
                CoWork Bundles combine multiple complementary MCPs into a single endpoint. In{' '}
                <Link href="/dashboard/bundles/new" className="text-achromatic-ink underline underline-offset-4 hover:text-saffron transition">
                  Dashboard / Create Bundle
                </Link>
                , describe your workflow in plain English and Splice Loom selects verified MCPs from the catalog, maps required environment variables, and generates the bundle manifest without inventing unsupported tools.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

