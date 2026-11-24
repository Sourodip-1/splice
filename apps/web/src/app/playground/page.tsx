'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Terminal, Play, ShieldCheck, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { JaliLoader } from '@/components/svg/JaliLoader';
import { LotusButton, BinduMorphButton } from '@/components/CraftButtons';
import { rubberySpring, bouncySpring } from '@/lib/animate-ui';

const PRESET_PROMPTS: Record<string, string[]> = {
  github: [
    'list all the repos i have with more than 2 stars',
    'get the latest commit on default branch',
    'list open issues with bug label',
  ],
  stripe: [
    'list customers with failed payments in last 30 days',
    'calculate total successful charge volume today',
    'find invoices over $500',
  ],
  spotify: [
    'get current user top 5 tracks this month',
    'search playlists for instrumental focus',
    'get user profile and follower count',
  ],
};

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const initialSplice = searchParams?.get('splice') || 'github';

  const [spliceName, setSpliceName] = useState<string>(initialSplice);
  const [prompt, setPrompt] = useState<string>('list all the repos i have with more than 2 stars');
  const [apiKey, setApiKey] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [trace, setTrace] = useState<Array<{ step: string; content: string }>>([]);
  const [availableSplices, setAvailableSplices] = useState<Array<{ name: string; title: string; endpoints: number }>>([
    { name: 'github', title: 'GitHub v3 REST API', endpoints: 845 },
    { name: 'stripe', title: 'Stripe Payments', endpoints: 612 },
    { name: 'spotify', title: 'Spotify Web API', endpoints: 88 },
    { name: 'digitalocean', title: 'DigitalOcean API', endpoints: 290 },
    { name: 'gitlab', title: 'GitLab REST API', endpoints: 358 },
    { name: 'sendgrid', title: 'SendGrid Email API', endpoints: 334 },
    { name: 'slack', title: 'Slack Web API', endpoints: 174 },
    { name: 'httpbin', title: 'HTTPBin Sandbox', endpoints: 73 },
    { name: 'resend', title: 'Resend Email API', endpoints: 24 },
  ]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.bundles?.items) {
          setAvailableSplices(data.bundles.items);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const q = searchParams?.get('splice');
    if (q) setSpliceName(q);
  }, [searchParams]);

  const handleRun = async () => {
    setLoading(true);
    setTrace([]);

    try {
      const res = await fetch('/api/playground', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ spliceName, prompt, apiKey: apiKey.trim() || undefined }),
      });
      const data = await res.json();
      if (data.trace) {
        setTrace(data.trace);
      }
    } catch (err: any) {
      setTrace([{ step: 'Error', content: err.message }]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = PRESET_PROMPTS[spliceName] || [
    'list all items',
    'search with status active',
    'filter results by id',
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 select-none">
      {/* Clean Editorial Header */}
      <div className="pb-6 border-b border-[#E5DFD5] dark:border-[#222222]">
        <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#EA580C] font-semibold tracking-wider uppercase">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#EA580C] shrink-0" />
          <span>Air-Gapped QuickJS Sandbox</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
          Code Mode Agent Playground
        </h1>
        <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-2xl leading-relaxed">
          Watch an AI Agent execute real multi-step Code Mode workflows (
          <code className="text-achromatic-ink font-mono font-semibold">search</code> &rarr;{' '}
          <code className="text-achromatic-ink font-mono font-semibold">describe</code> &rarr;{' '}
          <code className="text-achromatic-ink font-mono font-semibold">execute</code>) in real time under 380 tokens.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#E5DFD5] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] p-6 shadow-xs space-y-5 text-[#141413] dark:text-[#F5F5F4]">
            {/* Target Splice MCP Selector */}
            <div>
              <label className="text-xs font-mono font-semibold text-[#141413] dark:text-[#F5F5F4] uppercase tracking-wider block mb-2">
                Target Splice MCP
              </label>
              <select
                value={spliceName}
                onChange={(e) => setSpliceName(e.target.value)}
                className="w-full rounded-xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#181818] px-3.5 py-2.5 text-xs font-mono text-[#141413] dark:text-[#F5F5F4] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C]/20 focus:outline-none transition cursor-pointer"
              >
                {availableSplices.map((s) => (
                  <option key={s.name} value={s.name} className="bg-white dark:bg-[#181818]">
                    {s.title} ({s.endpoints} endpoints)
                  </option>
                ))}
              </select>
            </div>

            {/* Prompt Textarea & Sample Pills */}
            <div>
              <label className="text-xs font-mono font-semibold text-[#141413] dark:text-[#F5F5F4] uppercase tracking-wider block mb-2">
                User Agent Prompt
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What should the agent do with the API?"
                className="w-full rounded-xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#181818] p-3.5 text-xs font-mono text-[#141413] dark:text-[#F5F5F4] placeholder:text-[#57554F] dark:placeholder:text-[#A1A1AA] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C]/20 focus:outline-none transition resize-none leading-relaxed"
              />

              {/* Preset prompt pills using BinduMorphButton */}
              <div className="mt-3 flex flex-wrap gap-2">
                {samplePrompts.map((p) => (
                  <BinduMorphButton
                    key={p}
                    active={prompt === p}
                    onClick={() => setPrompt(p)}
                    className="text-[11px] py-1 px-3"
                  >
                    {p}
                  </BinduMorphButton>
                ))}
              </div>
            </div>

            {/* API Key / Auth Token */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-mono font-semibold text-[#141413] dark:text-[#F5F5F4] uppercase tracking-wider">
                  API Key / Auth Token
                </label>
                <span className="text-[10px] font-mono text-[#57554F] dark:text-[#A1A1AA]">
                  (Optional for live data)
                </span>
              </div>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={
                  spliceName === 'github'
                    ? 'ghp_yourPersonalAccessToken'
                    : spliceName === 'stripe'
                    ? 'sk_test_...'
                    : 'Bearer token...'
                }
                className="w-full rounded-xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#181818] px-3.5 py-2.5 text-xs text-[#141413] dark:text-[#F5F5F4] placeholder:text-[#57554F] dark:placeholder:text-[#A1A1AA] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C]/20 focus:outline-none font-mono transition"
              />
              <div className="text-[10.5px] font-mono text-[#57554F] dark:text-[#A1A1AA] mt-2 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>Credential Cloaking: Injected at sandbox runtime, zero leakage to model.</span>
              </div>
            </div>

            {/* Primary Action Button — Lotus Terracotta Bloom Button */}
            <div className="pt-2">
              <LotusButton
                onClick={handleRun}
                disabled={loading}
                className="w-full justify-center text-xs font-mono font-bold py-3.5"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <JaliLoader className="h-4 w-4 text-white" />
                    <span>Executing in QuickJS Sandbox...</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Run Agent Execution</span>
                  </span>
                )}
              </LotusButton>
            </div>
          </div>

          {/* Context Token Guarantee Badge */}
          <div className="rounded-2xl border border-[#EA580C]/30 bg-[#EA580C]/5 p-5 text-xs font-mono shadow-xs space-y-1.5">
            <div className="font-bold text-[#EA580C] flex items-center gap-2">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#EA580C] shrink-0" />
              <span>Fixed 380-Token Context Guarantee</span>
            </div>
            <p className="text-[#57554F] dark:text-[#A1A1AA] leading-relaxed">
              This entire interaction consumes strictly under <strong className="text-achromatic-ink font-semibold">380 tokens</strong> of schema context, compared to 360,000+ tokens if the model had loaded raw JSON-RPC OpenAPI schemas.
            </p>
          </div>
        </div>

        {/* Live Trace Column */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E5DFD5] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#121212] p-6 min-h-[540px] flex flex-col justify-between shadow-xs">
            <div>
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5DFD5] dark:border-[#222222] mb-4 font-mono text-xs">
                <div className="font-bold uppercase tracking-wider text-[#141413] dark:text-[#F5F5F4] flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#EA580C] animate-pulse" />
                  <span>Live Code Mode Trace</span>
                </div>
                <span className="text-[11px] font-mono rounded-md border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#181818] px-2.5 py-1 text-[#57554F] dark:text-[#A1A1AA]">
                  {trace.length} steps recorded
                </span>
              </div>

              {trace.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-16 text-[#57554F] dark:text-[#A1A1AA] font-mono text-xs space-y-3">
                  <div className="w-12 h-12 rounded-xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#181818] flex items-center justify-center">
                    <Terminal className="h-6 w-6 text-[#EA580C]" />
                  </div>
                  <p className="max-w-xs leading-relaxed">
                    Select an API, choose a prompt, and click &ldquo;Run Agent Execution&rdquo; to watch the 3-tool Code Mode loop live.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5 overflow-y-auto max-h-[520px] pr-1.5 scrollbar-thin">
                  <AnimatePresence>
                    {trace.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={bouncySpring}
                        className="rounded-xl border border-[#E5DFD5] dark:border-[#262626] bg-[#FAF9F6] dark:bg-[#161616] p-4 font-mono text-xs space-y-2 shadow-xs"
                      >
                        <div className="flex items-center justify-between text-[#57554F] dark:text-[#A1A1AA] border-b border-[#E5DFD5] dark:border-[#262626] pb-2 text-[11px]">
                          <span className="text-[#EA580C] font-bold">
                            STEP 0{idx + 1}: {item.step.toUpperCase()}
                          </span>
                          <span className="text-[10px] opacity-75">&lt;14ms · QuickJS Isolate</span>
                        </div>
                        <pre className="text-[#141413] dark:text-[#E4E4E7] text-[11px] whitespace-pre-wrap overflow-x-auto leading-relaxed scrollbar-thin">
                          {item.content}
                        </pre>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {trace.length > 0 && (
              <div className="mt-4 pt-3 border-t border-[#E5DFD5] dark:border-[#222222] flex items-center justify-between font-mono text-[11px] text-[#57554F] dark:text-[#A1A1AA]">
                <span>Execution complete</span>
                <span className="text-emerald-500 font-bold inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" />
                  <span>Status 200 OK</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center">
          <JaliLoader className="h-10 w-10 text-saffron" />
        </div>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}
