'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { LotusButton } from '@/components/CraftButtons';
import { GoogleIcon } from '@/components/svg/GoogleIcon';
import { SpliceLoader } from '@/components/SpliceLoader';
import { McpPickerModal } from '@/components/McpPickerModal';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import {
  Sparkles,
  Save,
  Plus,
  Trash2,
  Check,
  Copy,
  Terminal,
  Github,
  X,
  ExternalLink,
  Layers,
  Key,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface CoworkBundle {
  id: string;
  userId: string;
  slug: string;
  title: string;
  userPrompt: string;
  mcps: string[];
  description?: string;
  systemInstructions?: string;
  sampleCapabilities?: string[];
  requiredEnv?: string[];
  isPublic?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const PRESET_IDEAS = [
  {
    label: 'Docker + Slack Ops',
    prompt: 'Monitor Docker containers on our production host and post incident alerts to Slack in #infra',
  },
  {
    label: 'Billing & Repo Triage',
    prompt: 'Track Stripe failed charges, cross-reference customer GitHub issues, and alert on Slack',
  },
  {
    label: 'SecOps Key Rotation',
    prompt: 'Audit 1Password vault credentials, update GitLab CI/CD protected variables, and broadcast rotation signal over Ably',
  },
];

export default function CoworkStudioPage() {
  const { user, isAuthenticated, loading: authLoading, loginWithGoogle, loginWithGithub, loginWithEmail } = useAuth();

  const [bundles, setBundles] = useState<CoworkBundle[]>([]);
  const [selectedBundleId, setSelectedBundleId] = useState<string>('');

  // Active bundle editing state
  const [activeTitle, setActiveTitle] = useState('Docker & Slack Incident Responder');
  const [activeSlug, setActiveSlug] = useState('docker-slack-ops');
  const [userPrompt, setUserPrompt] = useState('Monitor Docker containers on our production host and post incident alerts to Slack in #infra');
  const [activeMcps, setActiveMcps] = useState<string[]>(['docker', 'slack']);
  const [description, setDescription] = useState('Inspects container health, restarts crashed containers, and posts triage reports to Slack in 1 turn.');
  const [systemInstructions, setSystemInstructions] = useState('You have access to Docker and Slack Code Mode tools. Use search to find container and messaging methods, and execute to query both in 1 turn.');
  const [sampleCapabilities, setSampleCapabilities] = useState<string[]>([
    'Inspect container status and filter exited containers',
    'Restart exited container and post log snippet to Slack #infra',
  ]);
  const [requiredEnv, setRequiredEnv] = useState<string[]>(['DOCKER_HOST', 'SLACK_BOT_TOKEN']);

  // IDE selector state
  const [activeIde, setActiveIde] = useState<'cursor' | 'claude' | 'antigravity' | 'vscode'>('cursor');

  // Modal for adding any MCP from store
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  // Loading & feedback states
  const [isLoadingBundles, setIsLoadingBundles] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  // Copy feedbacks
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Auth gate states
  const [loginEmail, setLoginEmail] = useState('');
  const [authActionLoading, setAuthActionLoading] = useState<string | null>(null);

  // Load bundles from Neon DB
  const fetchBundles = useCallback(async () => {
    setIsLoadingBundles(true);
    try {
      const res = await fetch('/api/cowork/bundles');
      const data = await res.json();
      if (data.bundles && data.bundles.length > 0) {
        setBundles(data.bundles);
        if (!selectedBundleId) {
          const first = data.bundles[0];
          selectBundle(first);
        }
      }
    } catch (err) {
      console.error('Failed to load bundles:', err);
    } finally {
      setIsLoadingBundles(false);
    }
  }, [selectedBundleId]);

  useEffect(() => {
    fetchBundles();
  }, [fetchBundles, isAuthenticated]);

  const selectBundle = (b: CoworkBundle) => {
    setSelectedBundleId(b.id);
    setActiveTitle(b.title);
    setActiveSlug(b.slug);
    setUserPrompt(b.userPrompt);
    setActiveMcps(b.mcps && b.mcps.length > 0 ? b.mcps : ['docker', 'slack']);
    setDescription(b.description || '');
    setSystemInstructions(b.systemInstructions || '');
    setSampleCapabilities(b.sampleCapabilities || []);
    setRequiredEnv(b.requiredEnv || []);
    setSaveStatus('idle');
  };

  // Synthesize with Mistral Large
  const handleSynthesize = async (promptToUse?: string) => {
    const p = promptToUse || userPrompt;
    if (!p.trim()) return;

    setIsSynthesizing(true);
    try {
      const res = await fetch('/api/cowork/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: p }),
      });

      const data = await res.json();
      if (data.bundle) {
        const b = data.bundle;
        setActiveTitle(b.title);
        setActiveSlug(b.slug);
        setActiveMcps(b.mcps);
        setDescription(b.description);
        setSystemInstructions(b.systemInstructions);
        setSampleCapabilities(b.sampleCapabilities || []);
        setRequiredEnv(b.requiredEnv || []);
        setSaveStatus('idle');
      }
    } catch (err) {
      console.error('Synthesis failed:', err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  // Add & Remove MCPs
  const handleAddMcp = (slug: string) => {
    if (!activeMcps.includes(slug)) {
      setActiveMcps((prev) => [...prev, slug]);
      setSaveStatus('idle');
    }
  };

  const handleRemoveMcp = (slug: string) => {
    if (activeMcps.length <= 1) return;
    setActiveMcps((prev) => prev.filter((s) => s !== slug));
    setSaveStatus('idle');
  };

  // Save Bundle to Neon Postgres
  const handleSaveBundle = async () => {
    if (!isAuthenticated) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/cowork/bundles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedBundleId.startsWith('bundle_') && selectedBundleId.includes('_') ? selectedBundleId : undefined,
          slug: activeSlug,
          title: activeTitle,
          userPrompt,
          mcps: activeMcps,
          description,
          systemInstructions,
          sampleCapabilities,
          requiredEnv,
        }),
      });

      const data = await res.json();
      if (data.bundle) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 3000);
        await fetchBundles();
        setSelectedBundleId(data.bundle.id);
      } else {
        setSaveStatus('error');
      }
    } catch {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  // New Bundle
  const handleNewBundle = () => {
    const newId = `bundle_${Date.now().toString(36).slice(-4)}`;
    setSelectedBundleId(newId);
    setActiveTitle('New CoWork Bundle');
    setActiveSlug('custom-bundle');
    setUserPrompt('');
    setActiveMcps(['github', 'slack']);
    setDescription('Autonomous multi-tool agent.');
    setSystemInstructions('You have access to Code Mode tools.');
    setSampleCapabilities([]);
    setRequiredEnv(['GITHUB_TOKEN', 'SLACK_BOT_TOKEN']);
    setSaveStatus('idle');
  };

  // Delete Bundle
  const handleDeleteBundle = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this bundle?')) return;
    try {
      await fetch(`/api/cowork/bundles?id=${id}`, { method: 'DELETE' });
      const next = bundles.filter((b) => b.id !== id);
      setBundles(next);
      if (selectedBundleId === id && next.length > 0) {
        selectBundle(next[0]);
      }
    } catch (err) {
      console.error('Failed to delete bundle:', err);
    }
  };

  // IDE Configuration JSON
  const mcpsJoined = activeMcps.join(',');
  const bundleReference = selectedBundleId && !selectedBundleId.startsWith('bundle_docker') ? selectedBundleId : mcpsJoined;

  const getIdeConfig = () => {
    const args = ['-y', '@postpipe/splice', 'cowork', bundleReference];

    if (activeIde === 'cursor' || activeIde === 'claude') {
      return JSON.stringify(
        {
          mcpServers: {
            [activeSlug || 'splice-cowork']: {
              command: 'npx',
              args,
            },
          },
        },
        null,
        2
      );
    }

    if (activeIde === 'antigravity') {
      return JSON.stringify(
        {
          mcp: {
            servers: {
              [activeSlug || 'splice-cowork']: {
                command: 'npx',
                args,
              },
            },
          },
        },
        null,
        2
      );
    }

    return JSON.stringify(
      {
        'mcp.servers': {
          [activeSlug || 'splice-cowork']: {
            command: 'npx',
            args,
          },
        },
      },
      null,
      2
    );
  };

  const currentCode = getIdeConfig();
  const cliInjectionCmd = `npx @postpipe/splice cowork ${bundleReference}`;
  const aiPrompt = `Configure the @postpipe/splice CoWork MCP server for "${activeTitle}" weaving [${activeMcps.join(', ')}].
Command: npx -y @postpipe/splice cowork ${bundleReference}
This compiles all ${activeMcps.length} APIs into unified Code Mode meta-tools under 1,500 tokens.`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyCliInjection = () => {
    navigator.clipboard.writeText(cliInjectionCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  const handleCopyAiPrompt = () => {
    navigator.clipboard.writeText(aiPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  // If not authenticated, show focused login gate
  if (!authLoading && !isAuthenticated) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center py-16 px-6 sm:px-8">
        <div className="relative z-10 max-w-md w-full mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-saffron/20 bg-saffron/5 text-saffron text-xs font-mono font-semibold mb-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
            <span>CoWork MCP Studio</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
            Sign in to CoWork
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-achromatic-muted leading-relaxed font-sans max-w-sm mx-auto">
            Synthesize multi-MCP agent clusters with Mistral Large and save your custom bundles to Neon Postgres.
          </p>

          <div className="mt-8 border border-achromatic-border bg-achromatic-surface p-6 sm:p-8 rounded-2xl shadow-xs text-left">
            <div className="space-y-3">
              <button
                type="button"
                onClick={async () => {
                  setAuthActionLoading('google');
                  await loginWithGoogle();
                  setAuthActionLoading(null);
                }}
                disabled={Boolean(authActionLoading)}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-sans text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                {authActionLoading === 'google' ? (
                  <div className="flex items-center gap-2">
                    <SpliceLoader className="h-4 w-4 text-achromatic-ink" />
                    <span>Connecting Google...</span>
                  </div>
                ) : (
                  <>
                    <GoogleIcon className="h-4 w-4 shrink-0" />
                    <span>Continue with Google</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={async () => {
                  setAuthActionLoading('github');
                  await loginWithGithub();
                  setAuthActionLoading(null);
                }}
                disabled={Boolean(authActionLoading)}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-sans text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                {authActionLoading === 'github' ? (
                  <div className="flex items-center gap-2">
                    <SpliceLoader className="h-4 w-4 text-achromatic-ink" />
                    <span>Connecting GitHub...</span>
                  </div>
                ) : (
                  <>
                    <Github className="h-4 w-4 shrink-0" />
                    <span>Continue with GitHub</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-achromatic-border" />
              </div>
              <div className="relative inline-flex items-center gap-1.5 px-3 bg-achromatic-surface text-[10px] font-mono text-achromatic-muted uppercase tracking-wider">
                <span className="w-1 h-1 rounded-full bg-saffron" />
                <span>or email</span>
                <span className="w-1 h-1 rounded-full bg-saffron" />
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!loginEmail) return;
                setAuthActionLoading('email');
                await loginWithEmail(loginEmail);
                setAuthActionLoading(null);
              }}
              className="space-y-3"
            >
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="developer@company.com"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-ink rounded-xl focus:outline-none focus:border-saffron transition"
              />
              <LotusButton type="submit" className="w-full justify-center">
                Enter Studio Workspace
              </LotusButton>
            </form>
          </div>

          <div className="mt-6 font-mono text-xs text-achromatic-muted">
            <Link href="/" className="hover:text-achromatic-ink transition">
              &larr; Return to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* 1,028+ MCP Picker Modal */}
      <McpPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        activeSlugs={activeMcps}
        onAddStrand={handleAddMcp}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-achromatic-ink">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-achromatic-border">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
              <span className="font-mono text-xs uppercase tracking-wider text-saffron font-semibold">
                Autonomous CoWork Studio
              </span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl text-achromatic-ink font-normal tracking-tight">
              Create Agent Bundles with Mistral AI
            </h1>
            <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1 max-w-2xl leading-relaxed">
              Describe your goal in plain English. Mistral Large will discover the right tools from our 1,028+ store,
              build your unified Code Mode bundle, and configure your IDE in 1 click.
            </p>
          </div>
        </div>

        {/* Natural Language Prompt Synthesis Bar */}
        <div className="mt-8 border border-achromatic-border bg-achromatic-surface rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs font-medium text-achromatic-ink">
            <Sparkles className="w-4 h-4 text-saffron" />
            <span>Describe Agent Requirements</span>
          </div>

          <div className="relative">
            <textarea
              rows={2}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="E.g. Monitor my Docker containers, restart crashed ones, and post outage alerts to Slack in #infra..."
              className="w-full px-4 py-3 text-xs sm:text-sm font-sans border border-achromatic-border bg-achromatic-bg text-achromatic-ink rounded-xl focus:outline-none focus:border-saffron transition resize-none leading-relaxed"
            />
          </div>

          {/* Preset Buttons + Synthesize Button */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-achromatic-muted">Try prompt:</span>
              {PRESET_IDEAS.map((idea) => (
                <button
                  key={idea.label}
                  type="button"
                  onClick={() => {
                    setUserPrompt(idea.prompt);
                    handleSynthesize(idea.prompt);
                  }}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-lg border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-muted hover:text-achromatic-ink transition cursor-pointer"
                >
                  {idea.label}
                </button>
              ))}
            </div>

            <LotusButton
              onClick={() => handleSynthesize()}
              disabled={isSynthesizing || !userPrompt.trim()}
              className="whitespace-nowrap"
            >
              {isSynthesizing ? (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <SpliceLoader className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>Synthesizing with Mistral...</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Synthesize Agent Bundle</span>
                </span>
              )}
            </LotusButton>
          </div>
        </div>

        {/* Main Two-Column Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (4 cols): My Saved Bundles Shelf */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="border border-achromatic-border bg-achromatic-surface rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-achromatic-border mb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-achromatic-ink">
                  <Layers className="w-4 h-4 text-saffron" />
                  <span>My Saved Bundles</span>
                  <span className="text-[10px] text-achromatic-muted font-normal">
                    ({bundles.length})
                  </span>
                </div>

                <button
                  onClick={handleNewBundle}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-saffron hover:bg-saffron/10 rounded-lg transition cursor-pointer"
                  title="Create new bundle"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              </div>

              {/* Bundles Cards List */}
              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {bundles.map((b) => {
                  const isSelected = b.id === selectedBundleId;
                  const mcps = b.mcps || [];
                  return (
                    <div
                      key={b.id}
                      onClick={() => selectBundle(b)}
                      className={`group relative p-3 rounded-xl border text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-saffron bg-saffron/[0.04]'
                          : 'border-achromatic-border bg-achromatic-bg/50 hover:bg-achromatic-surface hover:border-achromatic-ink/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            {isSelected && (
                              <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
                            )}
                            <h4 className="font-sans font-medium text-xs sm:text-sm text-achromatic-ink truncate">
                              {b.title}
                            </h4>
                          </div>

                          <div className="mt-2 flex flex-wrap gap-1">
                            {mcps.slice(0, 4).map((slug) => (
                              <span
                                key={slug}
                                className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 border border-achromatic-border font-mono text-[10px] text-achromatic-muted"
                              >
                                {slug}
                              </span>
                            ))}
                          </div>
                        </div>

                        {!b.id.startsWith('bundle_docker') && (
                          <button
                            onClick={(e) => handleDeleteBundle(b.id, e)}
                            className="opacity-0 group-hover:opacity-100 p-1 text-achromatic-muted hover:text-red-500 rounded transition"
                            title="Delete this bundle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* How CoWork Works Card */}
            <div className="border border-achromatic-border bg-achromatic-surface rounded-2xl p-4 sm:p-5 shadow-xs font-sans text-xs space-y-3">
              <h4 className="font-mono text-xs font-semibold text-achromatic-ink uppercase tracking-wider">
                How CoWork Works
              </h4>
              <div className="space-y-2.5 text-achromatic-muted text-[12px] leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-saffron/10 text-saffron flex items-center justify-center font-mono text-[10px] shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-achromatic-ink font-medium">Mistral Tool Synthesis:</strong> Mistral matches your requirements to the exact tools needed from our 1,028+ store.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-saffron/10 text-saffron flex items-center justify-center font-mono text-[10px] shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-achromatic-ink font-medium">1-Line IDE Setup:</strong> Paste the single generated `cowork` command into Cursor or Claude.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-saffron/10 text-saffron flex items-center justify-center font-mono text-[10px] shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    <strong className="text-achromatic-ink font-medium">Dynamic Agent Code:</strong> The AI writes its own small scripts on the fly to orchestrate all tools in 1 turn under 1,500 tokens.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (8 cols): Active Bundle & IDE Configuration */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Active Bundle Details Card */}
            <div className="border border-achromatic-border bg-achromatic-surface rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-achromatic-border">
                <div className="flex-1">
                  <label className="block font-mono text-[10px] text-achromatic-muted uppercase tracking-wider mb-1">
                    Synthesized Bundle Title
                  </label>
                  <input
                    type="text"
                    value={activeTitle}
                    onChange={(e) => {
                      setActiveTitle(e.target.value);
                      setSaveStatus('idle');
                    }}
                    className="w-full font-editorial text-2xl font-normal bg-transparent text-achromatic-ink border-b border-dashed border-transparent hover:border-achromatic-border focus:border-saffron focus:outline-none transition py-0.5"
                    placeholder="E.g. Docker & Slack Incident Responder"
                  />
                  {description && (
                    <p className="font-sans text-xs text-achromatic-muted mt-1 leading-relaxed">
                      {description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleSaveBundle}
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-xs font-mono text-achromatic-ink transition cursor-pointer disabled:opacity-50"
                  >
                    {isSaving ? (
                      <SpliceLoader className="w-3.5 h-3.5" />
                    ) : saveStatus === 'saved' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Saved to Account</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5 text-saffron" />
                        <span>Save Bundle</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Braided Tools Cluster */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-achromatic-ink">
                      Braided Tools ({activeMcps.length})
                    </span>
                    <span className="font-sans text-[11px] text-achromatic-muted">
                      &mdash; Combined context: ~{activeMcps.length * 380} tokens (vs. {activeMcps.length * 35000} raw tokens)
                    </span>
                  </div>

                  <button
                    onClick={() => setIsPickerOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-saffron bg-saffron/10 text-saffron hover:bg-saffron hover:text-white font-mono text-xs transition cursor-pointer font-medium"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add MCP from Store</span>
                  </button>
                </div>

                {/* Active Tool Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeMcps.map((slug) => (
                    <div
                      key={slug}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-achromatic-ink font-mono text-xs transition"
                    >
                      <div className="w-4 h-4 flex items-center justify-center shrink-0">
                        {getMcpIcon(slug, 'w-3.5 h-3.5 text-achromatic-ink')}
                      </div>
                      <span className="font-sans font-medium capitalize">{slug}</span>
                      <button
                        onClick={() => handleRemoveMcp(slug)}
                        disabled={activeMcps.length <= 1}
                        className="text-achromatic-muted hover:text-red-500 p-0.5 rounded transition disabled:opacity-30 disabled:hover:text-achromatic-muted cursor-pointer"
                        title={activeMcps.length <= 1 ? 'Minimum 1 MCP required' : 'Remove tool'}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Autonomous Tasks */}
              {sampleCapabilities.length > 0 && (
                <div className="mt-5 pt-4 border-t border-achromatic-border">
                  <div className="text-[11px] font-mono text-achromatic-muted uppercase tracking-wider mb-2">
                    Sample Autonomous Multi-Tool Tasks:
                  </div>
                  <div className="space-y-1.5 font-mono text-xs">
                    {sampleCapabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2 text-achromatic-ink/90">
                        <span className="text-saffron mt-0.5">&rsaquo;</span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Required Environment Keys */}
              {requiredEnv.length > 0 && (
                <div className="mt-4 pt-3 border-t border-achromatic-border flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-achromatic-muted flex items-center gap-1">
                    <Key className="w-3 h-3" />
                    <span>Required Secrets:</span>
                  </span>
                  {requiredEnv.map((env) => (
                    <code
                      key={env}
                      className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/5 border border-achromatic-border font-mono text-[10px] text-achromatic-ink"
                    >
                      {env}
                    </code>
                  ))}
                </div>
              )}
            </div>

            {/* IDE Configuration Box */}
            <div className="border border-achromatic-border bg-achromatic-surface rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-achromatic-border">
                <div>
                  <h3 className="font-editorial text-lg text-achromatic-ink font-normal">
                    One-Click IDE Configuration
                  </h3>
                  <p className="font-sans text-xs text-achromatic-muted mt-0.5">
                    Connect your AI agent to this entire multi-tool cluster via a single command.
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-achromatic-bg border border-achromatic-border rounded-xl font-mono text-xs shrink-0">
                  {(['cursor', 'claude', 'antigravity', 'vscode'] as const).map((ide) => (
                    <button
                      key={ide}
                      type="button"
                      onClick={() => setActiveIde(ide)}
                      className={`px-3 py-1 rounded-lg capitalize whitespace-nowrap shrink-0 transition cursor-pointer ${
                        activeIde === ide
                          ? 'bg-achromatic-surface text-achromatic-ink font-medium border border-achromatic-border shadow-2xs'
                          : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      {ide === 'vscode' ? 'VS Code' : ide === 'claude' ? 'Claude' : ide === 'antigravity' ? 'Antigravity' : 'Cursor'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Snippet Box */}
              <div className="relative mt-4 border border-achromatic-border rounded-xl bg-achromatic-bg p-4 font-mono text-xs">
                <button
                  onClick={handleCopyCode}
                  className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-[11px] text-achromatic-ink transition cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy JSON'}</span>
                </button>

                <pre className="text-achromatic-ink overflow-x-auto pr-24 py-1 leading-relaxed text-[12px]">
                  {currentCode}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-achromatic-border">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleCopyCliInjection}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-mono text-xs rounded-xl transition cursor-pointer font-medium"
                  >
                    {copiedCli ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied CLI Command</span>
                      </>
                    ) : (
                      <>
                        <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
                        <span>Copy CLI Injection</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCopyAiPrompt}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-saffron/40 bg-saffron/10 hover:bg-saffron/15 text-saffron font-mono text-xs rounded-xl transition cursor-pointer font-medium"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied Prompt for AI</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Copy Prompt for AI</span>
                      </>
                    )}
                  </button>
                </div>

                <span className="font-mono text-[11px] text-achromatic-muted">
                  <code>npx @postpipe/splice cowork {bundleReference}</code>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
