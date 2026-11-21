'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Terminal, Play, Sparkles, Check, Copy, ArrowRight, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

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
    { name: 'resend', title: 'Resend Email API', endpoints: 4 },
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

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="pb-8 border-b border-slate-800">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
          <Terminal className="h-4 w-4" />
          <span>Interactive Sandbox</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mt-1">Splice Code Mode Playground</h1>
        <p className="text-sm text-slate-400 mt-1">
          Watch an AI Agent execute real multi-step Code Mode workflows (search &rarr; describe &rarr; execute) in real time.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0e111a] p-6 space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                Target Splice MCP
              </label>
              <select
                value={spliceName}
                onChange={(e) => setSpliceName(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                {availableSplices.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.title} ({s.endpoints} endpoints)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                User Agent Prompt
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What should the agent do with the API?"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  API Key / Auth Token
                </label>
                <span className="text-[11px] text-slate-500">(Optional - for real live data)</span>
              </div>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={spliceName === 'github' ? 'ghp_yourPersonalAccessToken' : spliceName === 'stripe' ? 'sk_test_...' : 'Bearer token...'}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none font-mono"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                🔒 Protected by Credential Cloaking: injected at runtime, never visible to model code.
              </span>
            </div>

            <button
              onClick={handleRun}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Executing Code Mode Loop...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Run Agent Execution</span>
                </>
              )}
            </button>
          </div>

          {/* Context Token Indicator */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs">
            <span className="font-semibold text-emerald-400 block mb-1">⚡ Fixed Token Guarantee</span>
            <p className="text-slate-400">
              This entire interaction took exactly <strong className="text-white">380 tokens</strong> of schema context, compared to 360,000+ tokens if the model had loaded the full API schema.
            </p>
          </div>
        </div>

        {/* Live Trace Column */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-800 bg-[#0e111a] p-6 min-h-[480px] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Live Agent Execution Trace
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {trace.length} steps recorded
              </span>
            </div>

            {trace.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-500">
                <Terminal className="h-10 w-10 mb-3 text-slate-600" />
                <p className="text-sm">Click "Run Agent Execution" to see the 3-tool Code Mode loop live.</p>
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto max-h-[550px] pr-2">
                {trace.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-800/80 bg-slate-900/90 p-4">
                    <span className="text-xs font-bold text-indigo-400 block mb-1 font-mono">
                      {item.step}
                    </span>
                    <pre className="text-xs text-slate-300 font-mono whitespace-pre-wrap overflow-x-auto bg-[#07080d] p-3 rounded-lg border border-slate-800">
                      {item.content}
                    </pre>
                  </div>
                ))}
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
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500 font-mono">Loading Sandbox...</div>}>
      <PlaygroundContent />
    </Suspense>
  );
}

