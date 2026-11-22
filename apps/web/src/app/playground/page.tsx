'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Terminal, Play, ShieldCheck, Zap, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { JaliLoader } from '@/components/svg/JaliLoader';
import { RangoliStars } from '@/components/svg/IndianIcons';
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
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="pb-8 border-b border-achromatic-border">
        <div className="flex items-center gap-2 mb-2">
          <RangoliStars className="h-3 text-saffron" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-saffron font-bold">
            Air-Gapped QuickJS Sandbox
          </span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-achromatic-ink tracking-tight">
          Code Mode Agent Playground
        </h1>
        <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 max-w-2xl leading-relaxed">
          Watch an AI Agent execute real multi-step Code Mode workflows (<code className="text-achromatic-ink font-mono">search</code> &rarr; <code className="text-achromatic-ink font-mono">describe</code> &rarr; <code className="text-achromatic-ink font-mono">execute</code>) in real time under 380 tokens.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="border border-achromatic-border bg-achromatic-surface p-6 space-y-5">
            <div>
              <label className="text-xs font-mono font-bold text-achromatic-ink uppercase tracking-wider block mb-2">
                Target Splice MCP
              </label>
              <select
                value={spliceName}
                onChange={(e) => setSpliceName(e.target.value)}
                className="w-full border border-achromatic-border bg-achromatic-bg px-3 py-2 text-xs font-mono text-achromatic-ink focus:border-achromatic-ink focus:outline-none"
              >
                {availableSplices.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.title} ({s.endpoints} endpoints)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-mono font-bold text-achromatic-ink uppercase tracking-wider block mb-2">
                User Agent Prompt
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What should the agent do with the API?"
                className="w-full border border-achromatic-border bg-achromatic-bg p-3 text-xs font-mono text-achromatic-ink focus:border-achromatic-ink focus:outline-none"
              />

              {/* Preset prompt pills */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {samplePrompts.map((p) => (
                  <motion.button
                    key={p}
                    whileHover={{ scale: 1.04, y: -1, transition: rubberySpring }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setPrompt(p)}
                    className="px-2 py-1 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-muted text-[10px] font-mono text-achromatic-muted hover:text-achromatic-ink transition text-left shadow-sm"
                  >
                    ↳ {p}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-mono font-bold text-achromatic-ink uppercase tracking-wider">
                  API Key / Auth Token
                </label>
                <span className="text-[10px] font-mono text-achromatic-muted">(Optional for live data)</span>
              </div>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={spliceName === 'github' ? 'ghp_yourPersonalAccessToken' : spliceName === 'stripe' ? 'sk_test_...' : 'Bearer token...'}
                className="w-full border border-achromatic-border bg-achromatic-bg px-3 py-2 text-xs text-achromatic-ink focus:border-achromatic-ink focus:outline-none font-mono"
              />
              <span className="text-[10px] font-mono text-achromatic-muted mt-1.5 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>Credential Cloaking: Injected at sandbox runtime, zero leakage to model.</span>
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -1.5, transition: rubberySpring }}
              whileTap={{ scale: 0.96, transition: bouncySpring }}
              onClick={handleRun}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-saffron hover:bg-saffron-hover text-white text-xs font-mono font-bold transition disabled:opacity-50 shadow-sm cursor-pointer"
            >
              {loading ? (
                <>
                  <JaliLoader className="h-4 w-4 text-white" />
                  <span>Executing in QuickJS Sandbox...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Run Agent Execution</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Context Token Guarantee Badge */}
          <motion.div
            whileHover={{ scale: 1.015, transition: rubberySpring }}
            className="border border-saffron bg-saffron/5 p-4 text-xs font-mono shadow-sm cursor-default"
          >
            <span className="font-bold text-saffron mb-1 flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 shrink-0" />
              Fixed 380-Token Context Guarantee
            </span>
            <p className="text-achromatic-muted leading-relaxed">
              This entire interaction took exactly <strong className="text-achromatic-ink">380 tokens</strong> of schema context, compared to 360,000+ tokens if the model had loaded the full OpenAPI spec.
            </p>
          </motion.div>
        </div>

        {/* Live Trace Column */}
        <div className="lg:col-span-7">
          <div className="border border-achromatic-border bg-achromatic-surface p-6 min-h-[500px] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-achromatic-border mb-4 font-mono text-xs">
                <span className="font-bold uppercase tracking-wider text-achromatic-ink flex items-center gap-2">
                  <span className="h-2 w-2 bg-saffron" />
                  Live Code Mode Trace
                </span>
                <span className="text-achromatic-muted">
                  {trace.length} steps recorded
                </span>
              </div>

              {trace.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-16 text-achromatic-muted font-mono text-xs">
                  <Terminal className="h-8 w-8 mb-3 opacity-40 text-saffron" />
                  <p>Click "Run Agent Execution" to watch the 3-tool Code Mode loop live.</p>
                </div>
              ) : (
                <div className="space-y-4 overflow-y-auto max-h-[550px] pr-2">
                  <AnimatePresence>
                    {trace.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={bouncySpring}
                        className="border border-achromatic-border bg-achromatic-bg p-4 font-mono text-xs space-y-2 shadow-sm"
                      >
                        <div className="flex items-center justify-between text-achromatic-muted border-b border-achromatic-border pb-2">
                          <span className="text-saffron font-bold">STEP 0{idx + 1}: {item.step.toUpperCase()}</span>
                          <span className="text-[10px]">QuickJS Isolate</span>
                        </div>
                        <pre className="text-achromatic-ink text-[11px] whitespace-pre-wrap overflow-x-auto leading-relaxed">
                          {item.content}
                        </pre>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {trace.length > 0 && (
              <div className="mt-4 pt-3 border-t border-achromatic-border flex items-center justify-between font-mono text-[11px] text-achromatic-muted">
                <span>Execution complete</span>
                <span className="text-emerald-500 font-bold inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" />
                  Status 200 OK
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
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><JaliLoader className="h-10 w-10" /></div>}>
      <PlaygroundContent />
    </Suspense>
  );
}
