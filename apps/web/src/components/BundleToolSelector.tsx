'use client';

import React, { useEffect, useMemo, useState } from 'react';

export interface BundleTool {
  mcp: string;
  name: string;
  description: string;
}

interface McpToolOption extends BundleTool {}

const toolKey = (mcp: string, name: string) => `${mcp}::${name}`;

interface BundleToolSelectorProps {
  mcps: string[];
  initialTools?: BundleTool[];
  onChange: (tools: BundleTool[]) => void;
}

/**
 * Loads the real tool list for the selected MCP servers and lets the publisher
 * choose which tools the bundle exposes. Everything is fetched from the
 * marketplace records — nothing is hardcoded per provider.
 */
export function BundleToolSelector({ mcps, initialTools, onChange }: BundleToolSelectorProps) {
  const [availableTools, setAvailableTools] = useState<McpToolOption[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAppliedInitial, setHasAppliedInitial] = useState(false);

  const mcpKey = mcps.join(',');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (mcps.length === 0) {
        setAvailableTools([]);
        setSelectedKeys([]);
        onChange([]);
        return;
      }

      setIsLoading(true);
      const collected: McpToolOption[] = [];

      for (const mcpSlug of mcps) {
        try {
          const res = await fetch(`/api/marketplace/mcps/${encodeURIComponent(mcpSlug)}`);
          if (!res.ok) continue;
          const data = await res.json();
          const manifest = data?.mcp?.manifest || {};
          const tools = Array.isArray(manifest.tools)
            ? manifest.tools
            : Array.isArray(manifest.capabilities?.tools)
              ? manifest.capabilities.tools
              : [];
          for (const tool of tools) {
            const name = tool?.name || tool?.toolName;
            if (!name) continue;
            collected.push({
              mcp: mcpSlug,
              name,
              description: tool?.description || tool?.summary || '',
            });
          }
        } catch {
          // Ignore individual failures — other MCPs still load.
        }
      }

      if (cancelled) return;

      setAvailableTools(collected);

      let nextKeys: string[];
      if (!hasAppliedInitial && Array.isArray(initialTools) && initialTools.length > 0) {
        const initialKeySet = new Set(initialTools.map((t) => toolKey(t.mcp, t.name)));
        const matched = collected
          .map((t) => toolKey(t.mcp, t.name))
          .filter((k) => initialKeySet.has(k));
        nextKeys = matched.length > 0 ? matched : collected.map((t) => toolKey(t.mcp, t.name));
        setHasAppliedInitial(true);
      } else {
        nextKeys = collected.map((t) => toolKey(t.mcp, t.name));
      }

      setSelectedKeys(nextKeys);
      setIsLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mcpKey]);

  const selectedTools = useMemo(
    () =>
      availableTools
        .filter((t) => selectedKeys.includes(toolKey(t.mcp, t.name)))
        .map((t) => ({ mcp: t.mcp, name: t.name, description: t.description })),
    [availableTools, selectedKeys]
  );

  useEffect(() => {
    if (isLoading) return;
    onChange(selectedTools);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTools, isLoading]);

  const toggleTool = (mcp: string, name: string) => {
    const key = toolKey(mcp, name);
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  if (mcps.length === 0) return null;

  return (
    <div className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
            Bundled Tools ({selectedTools.length}/{availableTools.length})
          </h3>
          <p className="font-sans text-xs text-achromatic-muted mt-0.5">
            Only the tools you keep are exposed by this bundle.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSelectedKeys(availableTools.map((t) => toolKey(t.mcp, t.name)))}
          className="text-[11px] font-mono text-saffron hover:underline cursor-pointer"
        >
          Select all
        </button>
      </div>

      {isLoading ? (
        <p className="text-xs font-mono text-achromatic-muted">Loading tools…</p>
      ) : availableTools.length === 0 ? (
        <p className="text-xs font-mono text-achromatic-muted">
          No tools were found for the selected MCPs.
        </p>
      ) : (
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {availableTools.map((tool) => {
            const key = toolKey(tool.mcp, tool.name);
            const checked = selectedKeys.includes(key);
            return (
              <label
                key={key}
                className="flex items-start gap-2.5 p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg cursor-pointer hover:border-saffron/40 transition"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleTool(tool.mcp, tool.name)}
                  className="mt-0.5 rounded border-achromatic-border accent-[#EA580C]"
                />
                <span className="min-w-0">
                  <span className="font-mono text-[11px] font-bold text-achromatic-ink">
                    {tool.name}
                    <span className="ml-2 text-achromatic-muted font-normal">@{tool.mcp}</span>
                  </span>
                  {tool.description && (
                    <span className="block font-sans text-[11px] text-achromatic-muted mt-0.5">
                      {tool.description}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
