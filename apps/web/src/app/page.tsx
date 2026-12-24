'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';
import ProtocolThreeToolsSection from '@/components/ProtocolThreeToolsSection';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import {
  AnimatedCodeBlock,
  DEFAULT_CONFIG,
  type CodeTabItem,
} from '@/components/ui/animated-code-block';
import {
  AgentReasoningTrace,
  type ReasoningStep,
} from '@/components/ui/agent-reasoning-trace';
import {
  StructuralDiffInspector,
  type DiffLine,
} from '@/components/ui/structural-diff';
import { TokenGauge, type TokenSegment } from '@/components/ui/token-gauge';
import {
  BuildWaterfallScrubber,
  type BuildStage,
} from '@/components/ui/build-waterfall';
import {
  HairlineAccordion,
  type HairlineAccordionItem,
} from '@/components/ui/hairline-accordion';
import { MagneticMeshButton } from '@/components/ui/magnetic-mesh-button';
import { useAuth } from '@/context/AuthContext';

const ECOSYSTEM_ITEMS = [
  { name: 'stripe', label: 'Stripe' },
  { name: 'github', label: 'GitHub' },
  { name: 'cloudflare', label: 'Cloudflare' },
  { name: 'linear', label: 'Linear' },
  { name: 'supabase', label: 'Supabase' },
  { name: 'neon', label: 'Neon' },
  { name: 'slack', label: 'Slack' },
  { name: 'openai', label: 'OpenAI' },
];

const SPLICE_CODE_TABS: CodeTabItem[] = [
  {
    id: 'search',
    label: 'search.ts',
    filename: 'search.ts',
    focusLines: [2, 3, 4, 5],
    code: `// 01. Filter 486 Stripe endpoints inside the sandbox (~95 tokens)
const ops = await mcp.call('search', {
  predicate: "e => e.tags.includes('charges') && e.method === 'get'"
});

// Returns only matching endpoint IDs — zero schema bloat.
// [
//   { id: "stripe.charges.list", method: "GET", path: "/v1/charges" },
//   { id: "stripe.charges.retrieve", method: "GET", path: "/v1/charges/{id}" },
//   { id: "stripe.charges.search", method: "GET", path: "/v1/charges/search" }
// ]`,
  },
  {
    id: 'describe',
    label: 'describe.ts',
    filename: 'describe.ts',
    focusLines: [2, 3, 4],
    code: `// 02. Hydrate exact schema just-in-time (~140 tokens)
const spec = await mcp.call('describe', {
  toolId: 'stripe.charges.list'
});

// Exact TypeScript signature & JSON Schema loaded on demand.
// export function listCharges(params?: {
//   limit?: number;
//   customer?: string;
//   starting_after?: string;
// }): Promise<{ data: Charge[]; has_more: boolean }>;`,
  },
  {
    id: 'execute',
    label: 'execute.ts',
    filename: 'execute.ts',
    focusLines: [2, 3, 4, 5, 6, 7],
    code: `// 03. Compose multi-API logic in a single LLM turn (~145 tokens)
const result = await mcp.call('execute', {
  code: \`
    const charges = await client.stripe.listCharges({ limit: 10 });
    const failed = charges.data.filter(c => c.status === 'failed');
    if (failed.length === 0) return { ok: true, alerts: 0 };
    return await client.slack.postMessage({
      channel: '#billing-alerts',
      text: \`\${failed.length} failed charges detected\`
    });
  \`
});`,
  },
];

const SPLICE_TRACE_STEPS: ReasoningStep[] = [
  {
    id: 'search',
    title: 'search() matched 3 relevant operations',
    detail: 'Filtered 486 Stripe + 158 Slack endpoints in sandbox',
    kind: 'search',
    status: 'done',
    durationMs: 14,
    snippet: 'predicate: e => e.service === "stripe" || e.id.includes("postMessage")',
  },
  {
    id: 'describe',
    title: 'describe() hydrated 2 TypeScript signatures',
    detail: 'Loaded exact inputSchema just in time (140 tokens)',
    kind: 'think',
    status: 'done',
    durationMs: 9,
    snippet: 'stripe.charges.list, slack.chat.postMessage',
  },
  {
    id: 'execute',
    title: 'execute() ran cross-API workflow in 1 turn',
    detail: 'Proxy-injected keys stayed in local .env — never entered context',
    kind: 'code',
    status: 'done',
    durationMs: 184,
    snippet: 'npx @splice-mcp/splice run billing-ops --stdio',
  },
  {
    id: 'done',
    title: 'Completed under 380 tokens total',
    detail: '99.4% context reduction vs. native MCP tool definitions',
    kind: 'terminal',
    status: 'done',
    durationMs: 12,
    snippet: '380 tok used · 64,120 tok saved',
  },
];

const SPLICE_TOKEN_SEGMENTS: TokenSegment[] = [
  { id: 'files', label: 'Workspace Files', tokens: 22400, color: '#52525B' },
  { id: 'history', label: 'Chat History', tokens: 14800, color: '#71717A' },
  { id: 'system', label: 'System Prompt', tokens: 6400, color: '#3F3F46' },
  { id: 'splice', label: 'Splice 3-Tool Runtime', tokens: 1580, color: '#0070F3' },
];

const NATIVE_TOKEN_SEGMENTS: TokenSegment[] = [
  { id: 'stripe', label: 'Stripe MCP (486 tools)', tokens: 21400, color: '#E11D48' },
  { id: 'github', label: 'GitHub MCP (642 tools)', tokens: 19800, color: '#F97316' },
  { id: 'slack', label: 'Slack MCP (158 tools)', tokens: 12200, color: '#F59E0B' },
  { id: 'system', label: 'System & Files', tokens: 6800, color: '#52525B' },
];

const MCP_DIFF_LINES: DiffLine[] = [
  { id: 1, oldNum: 1, newNum: 1, type: 'ctx', region: 'header', code: '{' },
  { id: 2, oldNum: 2, newNum: 2, type: 'ctx', region: 'header', code: '  "mcpServers": {' },
  { id: 3, oldNum: 3, newNum: null, type: 'del', region: 'grid', code: '    "stripe": { "command": "npx", "args": ["@stripe/mcp"] }, // ~21k tok' },
  { id: 4, oldNum: 4, newNum: null, type: 'del', region: 'grid', code: '    "github": { "command": "npx", "args": ["@github/mcp"] }, // ~19k tok' },
  { id: 5, oldNum: 5, newNum: null, type: 'del', region: 'grid', code: '    "slack":  { "command": "npx", "args": ["@slack/mcp"] }   // ~12k tok' },
  { id: 6, oldNum: null, newNum: 3, type: 'add', region: 'grid', code: '    "splice-ops": {' },
  { id: 7, oldNum: null, newNum: 4, type: 'add', region: 'grid', code: '      "command": "npx",' },
  { id: 8, oldNum: null, newNum: 5, type: 'add', region: 'grid', code: '      "args": ["-y", "@splice-mcp/splice", "run", "ops-kit"] // 380 tok' },
  { id: 9, oldNum: null, newNum: 6, type: 'add', region: 'grid', code: '    }' },
  { id: 10, oldNum: 6, newNum: 7, type: 'ctx', region: 'footer', code: '  }' },
  { id: 11, oldNum: 7, newNum: 8, type: 'ctx', region: 'footer', code: '}' },
];

const SPLICE_WATERFALL_STAGES: BuildStage[] = [
  { id: 'resolve', label: 'Resolve bundle manifest', uncachedMs: 280, cachedMs: 18, cached: true },
  { id: 'search', label: 'search() sandbox filter', uncachedMs: 64, cachedMs: 14, cached: true },
  { id: 'describe', label: 'describe() schema hydrate', uncachedMs: 92, cachedMs: 9, cached: true },
  { id: 'upstream', label: 'Upstream MCP RPC', uncachedMs: 310, cachedMs: 145, cached: false },
  { id: 'return', label: 'Structured response', uncachedMs: 42, cachedMs: 12, cached: true },
];

const FAQ_ITEMS: HairlineAccordionItem[] = [
  {
    id: 'tokens',
    meta: '01',
    title: 'How does Code Mode stay under 380 tokens per server?',
    content:
      'Instead of injecting every endpoint JSON Schema into the model system prompt, Splice exposes exactly three fixed primitives: search(), describe(), and execute(). Schemas are hydrated on demand only for the operation your agent actually calls.',
  },
  {
    id: 'secrets',
    meta: '02',
    title: 'How are API keys kept out of LLM context?',
    content:
      'Credentials live exclusively in your local .env file or IDE mcp.json env block. When the agent runs a Code Mode call, the local Splice CLI injects headers and spawns upstream stdio or HTTP processes directly — raw keys are never serialized into prompts.',
  },
  {
    id: 'clients',
    meta: '03',
    title: 'Does npx @splice-mcp/splice run work with Cursor, Claude, and VS Code?',
    content:
      'Yes. Any Splice MCP or CoWork bundle runs as a standard MCP stdio or HTTP server. Use `npx @splice-mcp/splice add <slug>` to merge directly into Cursor, Claude Desktop, Claude Code, Windsurf, VS Code, or Antigravity config files.',
  },
  {
    id: 'wrap',
    meta: '04',
    title: 'Can I submit my own MCP JSON config?',
    content:
      'Yes. The submission flow accepts canonical Splice manifests, standard IDE `mcpServers` / `servers` JSON configs, and flat top-level MCP JSON objects — automatically normalizing commands, args, HTTP URLs, and env variable names.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [copiedHeroCli, setCopiedHeroCli] = useState(false);
  const [copiedBundleCli, setCopiedBundleCli] = useState(false);
  const [gaugeMode, setGaugeMode] = useState<'splice' | 'native'>('splice');
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const glowAngleRef = useRef<number>(135);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const sync = () => setIsDarkTheme(document.documentElement.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = heroVisualRef.current;
    if (!el) return;
    el.style.setProperty('--glow-angle', `${glowAngleRef.current.toFixed(2)}deg`);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const PROXIMITY_RADIUS = 230;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const pointer = pointerRef.current;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy);
      const current = glowAngleRef.current;

      let next: number;
      if (pointer.active && dist < PROXIMITY_RADIUS && dist > 1) {
        const targetDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const delta = ((targetDeg - current + 540) % 360) - 180;
        next = current + delta * (1 - Math.exp(-10 * dt));
      } else {
        next = current + 24 * dt;
      }

      glowAngleRef.current = next;
      el.style.setProperty('--glow-angle', `${next.toFixed(2)}deg`);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const bundleCli = 'npx @splice-mcp/splice run fullstack-nextjs-postgres';
  const heroCli = 'npx @splice-mcp/splice add stripe';

  const copyCommand = (cmd: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard?.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const eclipseBloomBg = isDarkTheme
    ? 'conic-gradient(from -70deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.22) 70deg, transparent 140deg, transparent 360deg)'
    : 'conic-gradient(from -70deg at 50% 50%, transparent 0deg, rgba(23,23,23,0.12) 70deg, transparent 140deg, transparent 360deg)';

  const eclipseCoronaBg = isDarkTheme
    ? 'conic-gradient(from -62deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.85) 62deg, transparent 124deg, transparent 360deg)'
    : 'conic-gradient(from -62deg at 50% 50%, transparent 0deg, rgba(23,23,23,0.42) 62deg, transparent 124deg, transparent 360deg)';

  const eclipseRimBg = isDarkTheme
    ? 'conic-gradient(from -52deg at 50% 50%, transparent 0deg, rgba(255,255,255,1) 52deg, transparent 104deg, transparent 360deg)'
    : 'conic-gradient(from -52deg at 50% 50%, transparent 0deg, rgba(23,23,23,0.75) 52deg, transparent 104deg, transparent 360deg)';

  return (
    <div className="relative bg-achromatic-bg text-achromatic-ink">
      {/* 1. Original Splice Hero — Atmospheric Monochrome Restraint */}
      <section
        onPointerMove={(e) => {
          pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="relative overflow-hidden bg-achromatic-bg"
      >
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-20 sm:pt-16 sm:pb-24">
          {/* Original 2-Zone Composition: Copy+Actions + Splice Compression Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10 min-h-[360px] sm:min-h-[410px]">
            {/* Left Column: Headline, Subline, Clean Pills & Inline CLI */}
            <div className="lg:col-span-5 space-y-6 relative z-10">
              <h1 className="font-sans text-[44px] sm:text-[56px] lg:text-[62px] font-normal tracking-[-0.045em] leading-[1.04] text-achromatic-ink">
                Compile any API
                <br />
                <span className="text-achromatic-muted">into 3 thin tools.</span>
              </h1>

              <p className="max-w-md text-[15px] leading-relaxed text-achromatic-muted">
                Compress 50,000-token MCP schemas into a 380-token Code Mode server for Cursor, Claude, and VS Code.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticMeshButton
                  label="Browse MCP Store"
                  variant={isDarkTheme ? 'chalk' : 'obsidian'}
                  onClick={() => router.push('/store')}
                  className="!h-10 !rounded-full !px-5 !text-[13.5px] !shadow-none"
                />
                <Link
                  href="/cowork"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-achromatic-border bg-achromatic-surface px-5 text-[13.5px] font-medium text-achromatic-ink transition-all hover:bg-achromatic-elevated active:scale-[0.97]"
                >
                  Open CoWork
                </Link>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => copyCommand(heroCli, setCopiedHeroCli)}
                  className="group inline-flex h-9 items-center gap-2.5 rounded-lg border border-achromatic-border bg-achromatic-surface px-3.5 font-mono text-xs text-achromatic-ink transition-all hover:border-achromatic-ink/30 hover:bg-achromatic-elevated active:scale-[0.97] cursor-pointer"
                  title="Copy CLI command"
                >
                  <span className="text-achromatic-muted select-none">$</span>
                  <span>{heroCli}</span>
                  {copiedHeroCli ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-achromatic-muted group-hover:text-achromatic-ink transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Center Column: Original Splice Compression Visual */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-0 select-none pointer-events-none">
              <div ref={heroVisualRef} className="relative z-10 w-full max-w-[440px]">
                {/* Layer 1: Wide Atmospheric Bloom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[68%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    transform: 'translate(-50%, -50%) rotate(var(--glow-angle, 135deg))',
                    background: eclipseBloomBg,
                    maskImage: 'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.45) 42%, transparent 72%)',
                    filter: 'blur(26px)',
                  }}
                />

                {/* Layer 2: Mid Eclipse Corona Hugging the Square Curves */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[26%] aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22%]"
                  style={{ filter: 'blur(11px)' }}
                >
                  <div
                    className="absolute inset-[-60%]"
                    style={{
                      transform: 'rotate(var(--glow-angle, 135deg))',
                      background: eclipseCoronaBg,
                    }}
                  />
                </div>

                {/* Layer 3: Crisp Bright Eclipse Rim Hugging the Exact Square Edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[24.5%] aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22%]"
                  style={{ filter: 'blur(2.5px)' }}
                >
                  <div
                    className="absolute inset-[-60%]"
                    style={{
                      transform: 'rotate(var(--glow-angle, 135deg))',
                      background: eclipseRimBg,
                    }}
                  />
                </div>

                <svg
                  viewBox="0 0 420 260"
                  className="relative z-10 w-full h-auto block"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="splice-in-line" x1="0" y1="130" x2="155" y2="130" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0" />
                      <stop offset="24%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0.06" />
                      <stop offset="65%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0.22" />
                      <stop offset="100%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0.36" />
                    </linearGradient>
                    <linearGradient id="splice-out-line" x1="255" y1="130" x2="395" y2="130" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0.7" />
                      <stop offset="100%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity="0.22" />
                    </linearGradient>
                    <linearGradient id="splice-core-border" x1="160" y1="70" x2="260" y2="190" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity={isDarkTheme ? '0.55' : '0.4'} />
                      <stop offset="100%" stopColor={isDarkTheme ? '#FFFFFF' : '#171717'} stopOpacity={isDarkTheme ? '0.12' : '0.12'} />
                    </linearGradient>
                  </defs>

                  {/* Many faint raw endpoint lines converging into the Splice core */}
                  {[
                    24, 42, 60, 78, 96, 113, 130, 147, 164, 182, 200, 218, 236,
                  ].map((y, idx) => (
                    <path
                      key={y}
                      d={`M 0 ${y} C 78 ${y}, 112 130, 160 130`}
                      stroke="url(#splice-in-line)"
                      strokeWidth={idx % 3 === 0 ? '1.1' : '0.75'}
                    />
                  ))}

                  {/* Small raw endpoints label */}
                  <text
                    x="20"
                    y="14"
                    fill={isDarkTheme ? '#71717A' : '#71717A'}
                    fontSize="9.5"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.06em"
                  >
                    500+ RAW TOOLS
                  </text>

                  {/* Central Obsidian Interlocking Splice Core (Splice's own mark, not a triangle) */}
                  <rect
                    x="160"
                    y="80"
                    width="100"
                    height="100"
                    rx="22"
                    fill={isDarkTheme ? '#050507' : '#FFFFFF'}
                    stroke="url(#splice-core-border)"
                    strokeWidth="1.2"
                  />
                  <g transform="translate(182 102) scale(1.75)">
                    <path
                      d="M5 10.5L13.5 5H21.5L10.5 14.5L17.5 19.5L14 23L5 16.5V10.5Z"
                      fill={isDarkTheme ? '#FAFAFA' : '#171717'}
                    />
                    <path
                      d="M27 21.5L18.5 27H10.5L21.5 17.5L14.5 12.5L18 9L27 15.5V21.5Z"
                      fill={isDarkTheme ? '#FAFAFA' : '#171717'}
                      fillOpacity="0.62"
                    />
                  </g>

                  {/* 3 Clean Output Strands: search / describe / execute */}
                  <path d="M 260 112 C 296 112, 304 82, 338 82" stroke="url(#splice-out-line)" strokeWidth="1.4" />
                  <path d="M 260 130 L 338 130" stroke="url(#splice-out-line)" strokeWidth="1.4" />
                  <path d="M 260 148 C 296 148, 304 178, 338 178" stroke="url(#splice-out-line)" strokeWidth="1.4" />

                  <circle cx="338" cy="82" r="2.6" fill={isDarkTheme ? '#EDEDED' : '#171717'} />
                  <circle cx="338" cy="130" r="2.6" fill={isDarkTheme ? '#EDEDED' : '#171717'} />
                  <circle cx="338" cy="178" r="2.6" fill={isDarkTheme ? '#EDEDED' : '#171717'} />

                  <text x="348" y="85.5" fill={isDarkTheme ? '#EDEDED' : '#171717'} fontSize="11" fontFamily="var(--font-mono), monospace">
                    search()
                  </text>
                  <text x="348" y="133.5" fill={isDarkTheme ? '#EDEDED' : '#171717'} fontSize="11" fontFamily="var(--font-mono), monospace">
                    describe()
                  </text>
                  <text x="348" y="181.5" fill={isDarkTheme ? '#EDEDED' : '#171717'} fontSize="11" fontFamily="var(--font-mono), monospace">
                    execute()
                  </text>
                </svg>

                {/* Progressive left-side blur overlays so converging lines blend into the background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3 top-[9%] -bottom-3 z-20 w-[36%]"
                  style={{
                    backdropFilter: 'blur(2.5px)',
                    maskImage: 'linear-gradient(to right, black 25%, transparent 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3 top-[9%] -bottom-3 z-20 w-[22%]"
                  style={{
                    backdropFilter: 'blur(6px)',
                    maskImage: 'linear-gradient(to right, black 20%, transparent 100%)',
                  }}
                />
              </div>
            </div>

            {/* Right Column: Hairline-Separated Splice Specs */}
            <div className="lg:col-span-2 relative z-10 border-t lg:border-t-0 lg:border-l border-achromatic-border pt-6 lg:pt-0 lg:pl-6">
              <dl className="grid grid-cols-3 lg:grid-cols-1 gap-5">
                <div>
                  <dt className="font-mono text-lg font-semibold tracking-tight text-achromatic-ink">
                    380 tok
                  </dt>
                  <dd className="mt-0.5 text-xs leading-snug text-achromatic-muted">
                    Fixed 3-tool footprint
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-lg font-semibold tracking-tight text-achromatic-ink">
                    1,028+
                  </dt>
                  <dd className="mt-0.5 text-xs leading-snug text-achromatic-muted">
                    Pre-compiled MCPs
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-lg font-semibold tracking-tight text-achromatic-ink">
                    Local .env
                  </dt>
                  <dd className="mt-0.5 text-xs leading-snug text-achromatic-muted">
                    Keys stay off-context
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Monochrome Ecosystem Strip */}
      <section className="border-y border-achromatic-border bg-achromatic-bg">
        <div className="mx-auto max-w-7xl px-6 py-7">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            {ECOSYSTEM_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={`/store?q=${item.name}`}
                className="group inline-flex items-center gap-2.5 text-achromatic-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-achromatic-ink"
              >
                <span className="h-4 w-4 flex items-center justify-center grayscale opacity-70 transition-all group-hover:grayscale-0 group-hover:opacity-100">
                  {getMcpIcon(item.name, 'w-4 h-4')}
                </span>
                <span className="font-sans text-[15px] font-semibold tracking-[-0.02em]">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live Code Mode & Execution Trace (Kilo UI) */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-16 border-b border-achromatic-border">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
              Code Mode
            </p>
            <h2 className="mt-1.5 font-sans text-2xl sm:text-4xl font-medium tracking-[-0.035em] text-achromatic-ink">
              Discover, hydrate, execute in one turn.
            </h2>
          </div>
          <Link
            href="/docs#code-mode"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-achromatic-muted hover:text-achromatic-ink transition-colors shrink-0"
          >
            <span>Read specification</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <AnimatedCodeBlock
              tabs={SPLICE_CODE_TABS}
              config={{
                ...DEFAULT_CONFIG,
                chrome: 'Tabs',
                frame: 'Flat',
                dots: 'Mono',
                theme: 'Auto',
                accentColor: '#0070F3',
                fontSize: 12.5,
                radius: 12,
                autoplay: true,
                loop: true,
                lineNumbers: true,
                copyable: true,
              }}
              className="h-full"
            />
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <AgentReasoningTrace
              title="Agent Execution Trace"
              steps={SPLICE_TRACE_STEPS}
              variant="timeline"
              defaultExpanded={true}
              autoPlay={false}
              collapsible={false}
              accentColor={isDarkTheme ? '#3291FF' : '#0070F3'}
              className="h-full"
            />
          </div>
        </div>
        </motion.div>
      </section>

      {/* 4. Interactive Context Budget & Waterfall Telemetry (Kilo UI) */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-16 border-b border-achromatic-border">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
              Telemetry
            </p>
            <h2 className="mt-1.5 font-sans text-2xl sm:text-4xl font-medium tracking-[-0.035em] text-achromatic-ink">
              Inspect every token and millisecond.
            </h2>
            <p className="mt-2 text-sm text-achromatic-muted leading-relaxed">
              Toggle between Splice and native MCP schemas to compare context usage, or click waterfall rows to simulate cache HIT and MISS timings.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-achromatic-border bg-achromatic-surface p-1 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setGaugeMode('splice')}
              className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] cursor-pointer ${
                gaugeMode === 'splice'
                  ? 'text-achromatic-bg'
                  : 'text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              {gaugeMode === 'splice' && (
                <motion.span
                  layoutId="telemetry-gauge-mode"
                  className="absolute inset-0 rounded-md bg-achromatic-ink"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
              <span className="relative z-10">Splice (71%)</span>
            </button>
            <button
              type="button"
              onClick={() => setGaugeMode('native')}
              className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] cursor-pointer ${
                gaugeMode === 'native'
                  ? 'text-achromatic-bg'
                  : 'text-achromatic-muted hover:text-achromatic-ink'
              }`}
            >
              {gaugeMode === 'native' && (
                <motion.span
                  layoutId="telemetry-gauge-mode"
                  className="absolute inset-0 rounded-md bg-achromatic-ink"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
              <span className="relative z-10">Native MCP (94%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 min-w-0 flex">
            <TokenGauge
              segments={gaugeMode === 'splice' ? SPLICE_TOKEN_SEGMENTS : NATIVE_TOKEN_SEGMENTS}
              maxTokens={64000}
              variant="bar"
              className="w-full max-w-none"
            />
          </div>

          <div className="lg:col-span-7 min-w-0 flex">
            <BuildWaterfallScrubber
              theme={isDarkTheme ? 'dark' : 'light'}
              initialStages={SPLICE_WATERFALL_STAGES}
              className="rounded-xl"
            />
          </div>
        </div>
        </motion.div>
      </section>

      {/* 5. 3-Tool Protocol Architecture */}
      <section id="protocol" className="mx-auto max-w-7xl px-6 py-14 sm:py-16 border-b border-achromatic-border">
        <ProtocolThreeToolsSection />
      </section>

      {/* 6. Real mcp.json Diff Inspector (Kilo UI StructuralDiffInspector) */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-16 border-b border-achromatic-border">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
              Drop-In Migration
            </p>
            <h2 className="mt-1.5 font-sans text-2xl sm:text-4xl font-medium tracking-[-0.035em] text-achromatic-ink">
              Replace three bloated servers with one line.
            </h2>
          </div>
        </div>

        <StructuralDiffInspector
          theme={isDarkTheme ? 'dark' : 'light'}
          fileName=".cursor/mcp.json"
          lines={MCP_DIFF_LINES}
          className="rounded-xl"
        />
        </motion.div>
      </section>

      {/* 7. CoWork CLI Runtime + Interactive FAQ (Kilo UI HairlineAccordion) */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: CoWork Terminal Card */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
                CoWork Bundles
              </p>
              <h2 className="mt-1.5 font-sans text-2xl sm:text-4xl font-medium tracking-[-0.035em] text-achromatic-ink leading-[1.1]">
                Local sandboxes for multi-API agents.
              </h2>
              <p className="mt-3 text-sm text-achromatic-muted leading-relaxed max-w-lg">
                Bundle Stripe, Slack, GitHub, or any community MCP behind one unified{' '}
                <code className="rounded bg-achromatic-elevated border border-achromatic-border px-1.5 py-0.5 font-mono text-xs text-achromatic-ink">
                  npx
                </code>{' '}
                command. API keys stay inside your local{' '}
                <code className="font-mono text-xs text-achromatic-ink">.env</code>.
              </p>
            </div>

            <div className="rounded-xl border border-achromatic-border bg-achromatic-surface overflow-hidden">
              <div className="flex items-center justify-between border-b border-achromatic-border bg-achromatic-elevated px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-achromatic-muted" />
                  <span className="font-mono text-xs font-medium text-achromatic-ink">
                    splice-cli — stdio wrapper
                  </span>
                </div>
                <span className="font-mono text-[10px] text-achromatic-muted">v0.1.5</span>
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed space-y-2.5 bg-achromatic-bg">
                <div className="text-achromatic-muted">
                  <span className="text-achromatic-ink select-none">$ </span>
                  {bundleCli} --stdio
                </div>
                <div className="text-achromatic-muted">
                  Resolved bundle <span className="text-achromatic-ink">fullstack-kit</span> · 3 MCPs · 14 tools indexed
                </div>
                <div className="border-t border-achromatic-border my-3" />
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div className="rounded-md border border-achromatic-border bg-achromatic-surface px-2.5 py-2">
                    <div className="text-achromatic-muted">github</div>
                    <div className="mt-0.5 text-achromatic-ink font-medium">stdio proxy</div>
                  </div>
                  <div className="rounded-md border border-achromatic-border bg-achromatic-surface px-2.5 py-2">
                    <div className="text-achromatic-muted">neon</div>
                    <div className="mt-0.5 text-achromatic-ink font-medium">http stream</div>
                  </div>
                  <div className="rounded-md border border-achromatic-border bg-achromatic-surface px-2.5 py-2">
                    <div className="text-achromatic-muted">stripe</div>
                    <div className="mt-0.5 text-achromatic-ink font-medium">486 endpoints</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/cowork"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-achromatic-ink px-5 text-[13px] font-medium text-achromatic-bg transition-all hover:opacity-90 active:scale-[0.97]"
              >
                <span>Explore CoWork</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => copyCommand(bundleCli, setCopiedBundleCli)}
                className="inline-flex h-10 items-center gap-2.5 rounded-full border border-achromatic-border bg-achromatic-surface px-4 font-mono text-xs text-achromatic-ink hover:bg-achromatic-elevated active:scale-[0.97] transition-all cursor-pointer"
                title="Copy command"
              >
                <span className="truncate max-w-[210px] sm:max-w-none">{bundleCli}</span>
                {copiedBundleCli ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-achromatic-muted shrink-0" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Kilo UI Hairline Accordion FAQ */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-achromatic-muted">
                FAQ
              </p>
              <h3 className="mt-1.5 font-sans text-xl sm:text-2xl font-medium tracking-[-0.03em] text-achromatic-ink">
                How Splice works under the hood
              </h3>
            </div>

            <HairlineAccordion
              items={FAQ_ITEMS}
              defaultOpenIds={['tokens']}
              className="max-w-none"
            />
          </div>
        </div>
        </motion.div>
      </section>
    </div>
  );
}
