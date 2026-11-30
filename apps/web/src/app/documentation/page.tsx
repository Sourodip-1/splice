'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Terminal, Check, Copy, ArrowLeft, Cpu, Layers, Code2 } from 'lucide-react';

export default function DocumentationPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>

        <div className="space-y-4 pb-8 border-b border-achromatic-border">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-saffron/30 bg-saffron/10 text-saffron text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Developer Reference</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            Splice Documentation
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-2xl leading-relaxed">
            Architecture, QuickJS memory sandboxing, CLI specifications, and IDE configuration guide.
          </p>
        </div>

        <div className="py-8 space-y-10 font-sans text-xs sm:text-sm text-achromatic-ink leading-relaxed">
          {/* Section 1: Quickstart CLI */}
          <section className="space-y-4">
            <h2 className="font-mono text-base font-bold text-achromatic-ink flex items-center gap-2">
              <Terminal className="w-4 h-4 text-saffron" />
              <span>1. Quickstart with Splice CLI</span>
            </h2>
            <p className="text-achromatic-muted">
              You can run any MCP specification or Splice Bundle without installing dependencies globally using npx:
            </p>

            <div className="p-4 rounded-2xl border border-achromatic-border bg-black/90 font-mono text-xs text-emerald-300 flex items-center justify-between">
              <code>npx @splice-mcp/splice run docker-slack-ops</code>
              <button
                type="button"
                onClick={() => copy('npx @splice-mcp/splice run docker-slack-ops', 'cli')}
                className="text-white/60 hover:text-white transition cursor-pointer p-1"
              >
                {copied === 'cli' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </section>

          {/* Section 2: IDE Configuration */}
          <section className="space-y-4">
            <h2 className="font-mono text-base font-bold text-achromatic-ink flex items-center gap-2">
              <Cpu className="w-4 h-4 text-achromatic-ink" />
              <span>2. IDE Configuration Guides</span>
            </h2>
            <p className="text-achromatic-muted">
              Add Splice servers to your favorite coding assistant:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <strong className="font-mono text-xs text-achromatic-ink block font-bold">Cursor</strong>
                <p className="text-[11px] text-achromatic-muted">
                  Open Cursor Settings &rarr; Features &rarr; MCP &rarr; Add New MCP Server. Command: <code className="font-mono text-achromatic-ink">npx</code>, Args: <code className="font-mono text-achromatic-ink">-y @splice-mcp/splice run &lt;slug&gt;</code>.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <strong className="font-mono text-xs text-achromatic-ink block font-bold">Claude Desktop</strong>
                <p className="text-[11px] text-achromatic-muted">
                  Add to <code className="font-mono text-achromatic-ink">~/Library/Application Support/Claude/claude_desktop_config.json</code> under <code className="font-mono text-achromatic-ink">mcpServers</code>.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <strong className="font-mono text-xs text-achromatic-ink block font-bold">Google Antigravity</strong>
                <p className="text-[11px] text-achromatic-muted">
                  Add to <code className="font-mono text-achromatic-ink">~/.gemini/antigravity/config.json</code> or register via the Antigravity MCP CLI.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface space-y-2">
                <strong className="font-mono text-xs text-achromatic-ink block font-bold">VS Code</strong>
                <p className="text-[11px] text-achromatic-muted">
                  Configure inside <code className="font-mono text-achromatic-ink">.vscode/settings.json</code> with the official MCP extension.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Architecture & QuickJS Sandbox */}
          <section className="space-y-4">
            <h2 className="font-mono text-base font-bold text-achromatic-ink flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-500" />
              <span>3. Code Mode Architecture</span>
            </h2>
            <p className="text-achromatic-muted">
              Splice replaces raw tool definitions with three meta-tools:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-achromatic-muted font-mono text-xs">
              <li><strong className="text-achromatic-ink">search(query)</strong>: Discovers API methods dynamically in sub-second time.</li>
              <li><strong className="text-achromatic-ink">describe(method)</strong>: Loads precise TypeScript signatures on demand.</li>
              <li><strong className="text-achromatic-ink">execute(script)</strong>: Runs multi-step pipelines inside an isolated QuickJS WebAssembly sandbox in 1 LLM turn.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

