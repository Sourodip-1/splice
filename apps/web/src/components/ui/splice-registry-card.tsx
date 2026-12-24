'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';

async function copyTextSafely(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
    }
  }
}

const HTTP_METHOD_RE = /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(.+)$/i;

export interface SpliceRegistryCardProps {
  title: string;
  slug: string;
  subtitle?: string;
  stageHeaderLeft?: string;
  metricLabel: string;
  stageFooterRight?: string;
  description: string;
  icon: React.ReactNode;
  sampleItems: string[];
  cliCommand: string;
  displayCommand?: string;
  promptText: string;
  href?: string;
  externalUrl?: string;
  onInspect?: () => void;
  onCliInjection?: () => void;
  onCopyCli?: () => void;
  onCopyPrompt?: () => void;
  headerAction?: React.ReactNode;
  extraControl?: React.ReactNode;
  featured?: boolean;
  forceCompact?: boolean;
  maxStageItems?: number;
  className?: string;
}

function RegistryStageGraphic({
  slug,
  stageHeaderLeft,
  metricLabel,
  stageFooterRight,
  icon,
  sampleItems,
  isFeatured,
  maxStageItems = 6,
}: {
  slug: string;
  stageHeaderLeft?: string;
  metricLabel: string;
  stageFooterRight?: string;
  icon: React.ReactNode;
  sampleItems: string[];
  isFeatured: boolean;
  maxStageItems?: number;
}) {
  const routes = (sampleItems || [])
    .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
    .slice(0, Math.max(1, maxStageItems));
  const branchCount = Math.max(1, routes.length);
  const ROW_PITCH = 32; // h-6 (24px) + gap-2 (8px)
  const svgHeight = Math.max(24, branchCount * ROW_PITCH - 8);
  const midY = svgHeight / 2;

  return (
    <div
      className={[
        'relative flex flex-col justify-between gap-3 overflow-hidden rounded-[11px] border border-achromatic-border bg-achromatic-bg p-4 transition-colors duration-200 group-hover:border-achromatic-ink/20',
        isFeatured ? 'min-h-[200px]' : 'min-h-[132px]',
      ].join(' ')}
    >
      {/* Subtle architectural crosshair guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 75% at 32% 55%, black 15%, transparent 100%)',
        }}
      >
        <div className="absolute inset-y-0 left-[38px] w-px bg-achromatic-ink/[0.05]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-achromatic-ink/[0.05]" />
      </div>

      {/* Stage Micro-Header */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-achromatic-muted">
          {stageHeaderLeft || `/${slug}`}
        </span>
        <span className="shrink-0 rounded-md border border-achromatic-border bg-achromatic-surface px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-achromatic-muted">
          {metricLabel}
        </span>
      </div>

      {/* Centered Icon-to-Endpoint Schematic */}
      <div className="relative z-10 my-auto flex items-center pt-1">
        {/* Machined Brand Tile */}
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-achromatic-border bg-achromatic-surface transition-all duration-200 group-hover:scale-[1.03] group-hover:border-achromatic-ink/25">
          {icon}
        </div>

        {/* Dynamic N-Branch Orthogonal Connector */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 32 ${svgHeight}`}
          style={{ height: `${svgHeight}px` }}
          fill="none"
          className="w-8 shrink-0 text-achromatic-ink/15 transition-colors duration-200 group-hover:text-achromatic-ink/30"
        >
          {branchCount === 1 ? (
            <path d={`M 0 ${midY} H 32`} stroke="currentColor" strokeWidth="1" />
          ) : (
            <>
              <path d={`M 0 ${midY} H 14`} stroke="currentColor" strokeWidth="1" />
              {routes.map((_, idx) => {
                const y = idx * ROW_PITCH + 12;
                if (Math.abs(y - midY) < 0.5) {
                  return (
                    <path
                      key={idx}
                      d={`M 14 ${midY} H 32`}
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  );
                }
                const d =
                  y < midY
                    ? `M 14 ${midY} V ${y + 4} Q 14 ${y} 18 ${y} H 32`
                    : `M 14 ${midY} V ${y - 4} Q 14 ${y} 18 ${y} H 32`;
                return <path key={idx} d={d} stroke="currentColor" strokeWidth="1" />;
              })}
              <circle cx="14" cy={midY} r="1.5" fill="currentColor" />
            </>
          )}
        </svg>

        {/* Stacked Route / Tool / MCP Pills */}
        <div
          className="flex min-w-0 flex-1 flex-col gap-2"
          style={{
            maskImage: 'linear-gradient(to right, black 82%, transparent 100%)',
          }}
        >
          {routes.map((entry, idx) => {
            const trimmed = entry.trim();
            const isOverflowSummary = trimmed.startsWith('+');
            const match = trimmed.match(HTTP_METHOD_RE);
            return (
              <div
                key={`${entry}-${idx}`}
                className={[
                  'flex h-6 items-center gap-1.5 truncate rounded-md border px-2 font-mono text-[10.5px] transition-colors duration-200',
                  isOverflowSummary
                    ? 'border-dashed border-achromatic-border bg-achromatic-bg text-achromatic-muted/80'
                    : 'border-achromatic-border bg-achromatic-surface text-achromatic-muted group-hover:border-achromatic-ink/20 group-hover:text-achromatic-ink',
                ].join(' ')}
              >
                {match ? (
                  <>
                    <span className="shrink-0 text-[9.5px] font-medium text-achromatic-muted/80 transition-colors group-hover:text-achromatic-muted">
                      {match[1].toUpperCase()}
                    </span>
                    <span className="truncate tracking-tight">{match[2]}</span>
                  </>
                ) : (
                  <span className="truncate tracking-tight">{entry}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Footer Spec Line (Featured Stage Only) */}
      {isFeatured && (
        <div className="relative z-10 flex items-center justify-between pt-2 font-mono text-[10px] text-achromatic-muted">
          <span className="truncate">/{slug}</span>
          <span className="shrink-0">{stageFooterRight || 'Code Mode · <1.5k tok'}</span>
        </div>
      )}
    </div>
  );
}

export function SpliceRegistryCard({
  title,
  slug,
  subtitle,
  stageHeaderLeft,
  metricLabel,
  stageFooterRight,
  description,
  icon,
  sampleItems,
  cliCommand,
  displayCommand,
  promptText,
  href,
  externalUrl,
  onInspect,
  onCliInjection,
  onCopyCli,
  onCopyPrompt,
  headerAction,
  extraControl,
  featured = false,
  forceCompact = false,
  maxStageItems = 6,
  className = '',
}: SpliceRegistryCardProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--card-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--card-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const isFeatured = Boolean(featured && !forceCompact);
  const shownCommand = displayCommand || cliCommand;

  const handleCopyCli = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await copyTextSafely(cliCommand);
    setCopiedCli(true);
    onCopyCli?.();
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  const handleCopyPrompt = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await copyTextSafely(promptText);
    setCopiedPrompt(true);
    onCopyPrompt?.();
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const titleNode = href ? (
    <Link
      href={href}
      onClick={(e) => e.stopPropagation()}
      className="truncate text-[15px] font-medium tracking-tight text-achromatic-ink transition-opacity hover:opacity-80"
    >
      {title}
    </Link>
  ) : onInspect ? (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onInspect();
      }}
      className="truncate text-left text-[15px] font-medium tracking-tight text-achromatic-ink transition-opacity hover:opacity-80 cursor-pointer"
    >
      {title}
    </button>
  ) : (
    <h3 className="truncate text-[15px] font-medium tracking-tight text-achromatic-ink">
      {title}
    </h3>
  );

  const arrowAction = href ? (
    <Link
      href={href}
      onClick={(e) => e.stopPropagation()}
      aria-label={`Open ${title}`}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-achromatic-muted transition-all duration-200 hover:bg-achromatic-elevated hover:text-achromatic-ink group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
    >
      <ArrowUpRight className="h-3.5 w-3.5" />
    </Link>
  ) : externalUrl ? (
    <a
      href={externalUrl}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      aria-label={`${title} repository or documentation`}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-achromatic-muted transition-all duration-200 hover:bg-achromatic-elevated hover:text-achromatic-ink group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
    >
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  ) : onInspect ? (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onInspect();
      }}
      aria-label={`Inspect ${title}`}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-achromatic-muted transition-all duration-200 hover:bg-achromatic-elevated hover:text-achromatic-ink group-hover:translate-x-[1px] group-hover:-translate-y-[1px] cursor-pointer"
    >
      <ArrowUpRight className="h-3.5 w-3.5" />
    </button>
  ) : null;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onClick={onInspect && !href ? onInspect : undefined}
      className={[
        'group relative rounded-2xl border border-achromatic-border bg-achromatic-surface p-2.5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-achromatic-ink/25',
        isFeatured
          ? 'grid grid-cols-1 gap-3 lg:col-span-2 lg:grid-cols-[0.95fr_1.15fr] lg:gap-4'
          : 'flex flex-col gap-3',
        onInspect && !href ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
    >
      {/* Subtle monochrome pointer-reactive sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--card-x, 50%) var(--card-y, 50%), color-mix(in srgb, var(--foreground) 7%, transparent), transparent 70%)',
        }}
      />
      {/* Recessed Visual Stage */}
      <RegistryStageGraphic
        slug={slug}
        stageHeaderLeft={stageHeaderLeft}
        metricLabel={metricLabel}
        stageFooterRight={stageFooterRight}
        icon={icon}
        sampleItems={sampleItems}
        isFeatured={isFeatured}
        maxStageItems={maxStageItems}
      />

      {/* Editorial Body & Action Dock */}
      <div
        className={[
          'flex flex-1 flex-col justify-between px-1.5 pb-1',
          isFeatured ? 'lg:py-1.5 lg:pr-2' : 'pt-0.5',
        ].join(' ')}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-baseline gap-2">
              {titleNode}
              {!isFeatured && subtitle && (
                <span className="hidden max-w-[96px] shrink-0 truncate font-mono text-[11px] text-achromatic-muted sm:inline">
                  {subtitle}
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-0.5">
              {headerAction}
              {arrowAction}
            </div>
          </div>

          <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-achromatic-muted">
            {description}
          </p>
        </div>

        <div className="mt-4 space-y-2">
          {extraControl}

          {/* Click-to-Copy CLI Bar */}
          <button
            type="button"
            onClick={handleCopyCli}
            title={`Copy full command: ${cliCommand}`}
            className="flex w-full items-center justify-between gap-2 rounded-[9px] border border-achromatic-border bg-achromatic-bg px-3 py-2 text-left font-mono text-[11.5px] text-achromatic-muted transition-all hover:border-achromatic-ink/25 hover:text-achromatic-ink active:scale-[0.98] focus:outline-none focus-visible:border-achromatic-ink/40 cursor-pointer"
          >
            <span className="flex min-w-0 items-center gap-2 truncate">
              <span className="select-none text-achromatic-muted/70">&gt;_</span>
              <span className="truncate">{shownCommand}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[10.5px]">
              {copiedCli ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <Copy className="h-3.5 w-3.5 transition-colors" />
              )}
            </span>
          </button>

          {/* Paired Action Row */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCliInjection?.();
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[9px] border border-achromatic-border bg-achromatic-elevated px-3 py-2 text-[12px] font-medium text-achromatic-ink transition-all hover:border-achromatic-ink/25 active:scale-[0.97] cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5 text-achromatic-muted" />
              <span>CLI Injection</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[9px] bg-achromatic-ink px-3 py-2 text-[12px] font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.97] cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <span>Copy Prompt</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                       CLI Injection Command Modal                          */
/* -------------------------------------------------------------------------- */

export type ClientTarget = 'claude-code' | 'cursor' | 'windsurf' | 'vscode';

export interface CliInjectionModalItem {
  name: string;
  slug: string;
  metricLabel: string;
  icon: React.ReactNode;
  mode: 'add' | 'run' | 'wrap';
  rawCommand?: string;
}

export function CliInjectionModal({
  item,
  onClose,
  onCopySuccess,
}: {
  item: CliInjectionModalItem | null;
  onClose: () => void;
  onCopySuccess?: (label: string) => void;
}) {
  const [target, setTarget] = useState<ClientTarget>('claude-code');
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const clientLabels: Record<ClientTarget, string> = {
    'claude-code': 'Claude Code',
    cursor: 'Cursor',
    windsurf: 'Windsurf',
    vscode: 'VS Code',
  };

  const injectionCmd = item
    ? item.mode === 'wrap'
      ? `npx @splice-mcp/splice wrap ${item.rawCommand || `npx -y ${item.slug}`}`
      : `npx @splice-mcp/splice add ${item.slug} --client ${target}`
    : '';

  const jsonSnippet = item
    ? (() => {
        const args =
          item.mode === 'wrap'
            ? ['-y', '@splice-mcp/splice', 'wrap', ...(item.rawCommand || `npx -y ${item.slug}`).split(/\s+/)]
            : ['-y', '@splice-mcp/splice', 'run', item.slug];
        const server = { command: 'npx', args };
        const config =
          target === 'vscode'
            ? { 'mcp.servers': { [item.slug]: server } }
            : { mcpServers: { [item.slug]: server } };
        return JSON.stringify(config, null, 2);
      })()
    : '';

  const handleCopyCommand = async () => {
    if (!item) return;
    await copyTextSafely(injectionCmd);
    setCopiedCmd(true);
    onCopySuccess?.(`${clientLabels[target]} command`);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  const handleCopyJson = async () => {
    if (!item) return;
    await copyTextSafely(jsonSnippet);
    onCopySuccess?.('mcp.json snippet');
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cli-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-achromatic-border bg-achromatic-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-achromatic-border px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-achromatic-border bg-achromatic-bg">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h2
                    id="cli-modal-title"
                    className="truncate text-[13.5px] font-medium text-achromatic-ink"
                  >
                    CLI Injection · {item.name}
                  </h2>
                  <p className="font-mono text-[10.5px] text-achromatic-muted">
                    /{item.slug} · {item.metricLabel}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-achromatic-border bg-achromatic-bg px-2 py-0.5 font-mono text-[10px] text-achromatic-muted transition-all hover:border-achromatic-ink/30 hover:text-achromatic-ink active:scale-[0.95] cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Client Selector Tabs */}
            <div className="p-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.11em] text-achromatic-muted">
                <span>Target Client</span>
                <span>Auto-writes MCP config</span>
              </div>

              <div className="mt-2 grid grid-cols-4 gap-1.5 rounded-xl border border-achromatic-border bg-achromatic-bg p-1">
                {(Object.keys(clientLabels) as ClientTarget[]).map((key) => {
                  const active = target === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTarget(key)}
                      className={[
                        'rounded-lg px-2 py-1.5 text-[11.5px] font-medium transition-all active:scale-[0.97] cursor-pointer',
                        active
                          ? 'bg-achromatic-elevated text-achromatic-ink border border-achromatic-border'
                          : 'text-achromatic-muted hover:text-achromatic-ink border border-transparent',
                      ].join(' ')}
                    >
                      {clientLabels[key]}
                    </button>
                  );
                })}
              </div>

              {/* Recessed Command Stage */}
              <div className="mt-3 overflow-hidden rounded-xl border border-achromatic-border bg-achromatic-bg">
                <div className="flex items-center justify-between border-b border-achromatic-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-achromatic-muted">
                  <span>Terminal Command</span>
                  <span>One-step inject</span>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                  <code className="overflow-x-auto font-mono text-[12px] text-achromatic-ink">
                    <span className="mr-1.5 text-achromatic-muted">$</span>
                    {injectionCmd}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="shrink-0 rounded-lg bg-achromatic-ink px-3 py-1.5 text-[11.5px] font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.96] cursor-pointer"
                  >
                    {copiedCmd ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Manual JSON Config Preview */}
              <div className="mt-3 overflow-hidden rounded-xl border border-achromatic-border bg-achromatic-bg">
                <div className="flex items-center justify-between border-b border-achromatic-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-achromatic-muted">
                  <span>Generated mcp.json</span>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="text-achromatic-muted transition-colors hover:text-achromatic-ink cursor-pointer"
                  >
                    Copy JSON
                  </button>
                </div>
                <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-achromatic-muted">
                  {jsonSnippet}
                </pre>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
