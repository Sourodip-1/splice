'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Check,
  Copy,
  KeyRound,
  Terminal,
  FileCode2,
  AlertTriangle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  ENV_GUIDE_EVENT,
  HIDE_ENV_GUIDE_KEY,
  type EnvSetupGuidePayload,
  getSampleTokenForEnv,
} from '@/lib/service-env';

type AnimPhase = 'placeholder' | 'mistake' | 'removing-braces' | 'valid';

const PHASE_DURATION_MS: Record<AnimPhase, number> = {
  placeholder: 1500,
  mistake: 2000,
  'removing-braces': 1400,
  valid: 2800,
};

const PHASE_ORDER: AnimPhase[] = ['placeholder', 'mistake', 'removing-braces', 'valid'];

export function EnvSetupGuideModal() {
  const [payload, setPayload] = useState<EnvSetupGuidePayload | null>(null);
  const [phase, setPhase] = useState<AnimPhase>('placeholder');
  const [copiedVar, setCopiedVar] = useState<string | null>(null);
  const [copiedCli, setCopiedCli] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<EnvSetupGuidePayload>;
      if (!custom.detail || !custom.detail.requiredEnv?.length) return;
      setPayload(custom.detail);
      setPhase('placeholder');
    };
    window.addEventListener(ENV_GUIDE_EVENT, onOpen);
    return () => window.removeEventListener(ENV_GUIDE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPayload(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const timer = setTimeout(() => {
      const idx = PHASE_ORDER.indexOf(phase);
      setPhase(PHASE_ORDER[(idx + 1) % PHASE_ORDER.length]);
    }, PHASE_DURATION_MS[phase]);
    return () => clearTimeout(timer);
  }, [payload, phase]);

  if (!payload) return null;

  const primaryEnv = payload.requiredEnv[0] || 'API_KEY';
  const sampleToken = getSampleTokenForEnv(primaryEnv);

  const handleClose = () => setPayload(null);

  const handleDontShowAgain = () => {
    try {
      localStorage.setItem(HIDE_ENV_GUIDE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setPayload(null);
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    if (label === 'cli') {
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 1600);
    } else {
      setCopiedVar(label);
      setTimeout(() => setCopiedVar(null), 1600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="env-guide-title"
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-achromatic-line bg-white dark:bg-[#141413] text-achromatic-ink shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-achromatic-line bg-[#FAF8F5] dark:bg-[#1A1917]">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 w-8 h-8 rounded-lg bg-saffron/10 border border-saffron/25 text-saffron flex items-center justify-center shrink-0">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-saffron/10 text-saffron border border-saffron/20">
                  <Check className="w-3 h-3" />
                  CLI Copied
                </span>
                <span className="text-xs font-mono text-achromatic-secondary">
                  {payload.requiredEnv.length} env variable{payload.requiredEnv.length > 1 ? 's' : ''} required
                </span>
              </div>
              <h2 id="env-guide-title" className="text-base font-semibold tracking-tight mt-1">
                Configure API credentials for {payload.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close setup guide"
            className="p-1.5 rounded-md text-achromatic-secondary hover:text-achromatic-ink hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* Copied Command + Required Env Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg border border-achromatic-line bg-[#F8F7F4] dark:bg-[#1C1B19]">
            <code className="font-mono text-xs text-achromatic-ink truncate">{payload.cli}</code>
            <button
              type="button"
              onClick={() => copyText(payload.cli, 'cli')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono border border-achromatic-line bg-white dark:bg-[#141413] hover:border-saffron/50 transition-colors shrink-0 self-end sm:self-auto"
            >
              {copiedCli ? <Check className="w-3 h-3 text-saffron" /> : <Copy className="w-3 h-3 text-achromatic-secondary" />}
              {copiedCli ? 'Copied' : 'Copy again'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-achromatic-secondary">Required:</span>
            {payload.requiredEnv.map((envKey) => (
              <button
                key={envKey}
                type="button"
                onClick={() => copyText(envKey, envKey)}
                title={`Copy ${envKey}`}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-achromatic-line bg-[#FAF8F5] dark:bg-[#1C1B19] hover:border-saffron/50 font-mono text-[11px] font-medium transition-colors"
              >
                <span>{envKey}</span>
                {copiedVar === envKey ? (
                  <Check className="w-3 h-3 text-saffron" />
                ) : (
                  <Copy className="w-3 h-3 text-achromatic-secondary" />
                )}
              </button>
            ))}
          </div>

          {/* Option 1: Interactive Terminal Prompt */}
          <div className="rounded-lg border border-achromatic-line bg-[#111110] text-[#F4F2EE] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E7E4DD]">
                <Terminal className="w-3.5 h-3.5 text-saffron" />
                <span>Option 1 (Recommended): Paste right in your terminal</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-[#C9C4BA]">
                Enter = Skip
              </span>
            </div>
            <pre className="font-mono text-[11px] leading-relaxed overflow-x-auto text-[#D4CFC4]">
              <span className="text-[#8E8A82]">$</span> {payload.cli}{'\n'}
              <span className="text-saffron">?</span> Paste <span className="text-white font-semibold">{primaryEnv}</span> (or press Enter to skip): <span className="text-[#93C5FD]">{sampleToken.slice(0, 12)}••••••••</span>{'\n'}
              <span className="text-emerald-400">✓</span> Saved raw key to IDE mcp.json (no braces needed)
            </pre>
          </div>

          {/* Option 2: Animated Brace-Removal Demo for mcp.json */}
          <div className="rounded-lg border border-achromatic-line bg-[#111110] text-[#F4F2EE] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E7E4DD]">
                <FileCode2 className="w-3.5 h-3.5 text-saffron" />
                <span>Option 2: Editing <code className="text-white">mcp.json</code> manually? Remove <code className="text-amber-300">{'${'}</code> and <code className="text-amber-300">{'}'}</code></span>
              </div>
              <button
                type="button"
                onClick={() => setPhase('placeholder')}
                className="inline-flex items-center gap-1 text-[10px] font-mono text-[#A8A39A] hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Replay
              </button>
            </div>

            {/* Step progress indicator */}
            <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setPhase('placeholder')}
                className={`px-2 py-1 rounded text-left truncate transition-colors ${
                  phase === 'placeholder' ? 'bg-white/15 text-white' : 'bg-white/5 text-[#8E8A82]'
                }`}
              >
                1. Default
              </button>
              <button
                type="button"
                onClick={() => setPhase('mistake')}
                className={`px-2 py-1 rounded text-left truncate transition-colors ${
                  phase === 'mistake' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-[#8E8A82]'
                }`}
              >
                2. Don&apos;t keep {'${ }'}
              </button>
              <button
                type="button"
                onClick={() => setPhase('removing-braces')}
                className={`px-2 py-1 rounded text-left truncate transition-colors ${
                  phase === 'removing-braces' ? 'bg-saffron/25 text-orange-300 border border-saffron/40' : 'bg-white/5 text-[#8E8A82]'
                }`}
              >
                3. Strip braces
              </button>
              <button
                type="button"
                onClick={() => setPhase('valid')}
                className={`px-2 py-1 rounded text-left truncate transition-colors ${
                  phase === 'valid' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-white/5 text-[#8E8A82]'
                }`}
              >
                4. Ready
              </button>
            </div>

            {/* Live animated mcp.json code block */}
            <div className="rounded-md bg-[#0B0B0A] border border-white/10 px-3.5 py-3 font-mono text-[12px] leading-relaxed overflow-x-auto">
              <div className="text-[#8E8A82]">{`"${payload.slug}": {`}</div>
              <div className="pl-4 text-[#A8A39A]">{`"command": "npx",`}</div>
              <div className="pl-4 text-[#A8A39A]">{`"args": ["-y", "@splice-mcp/splice", "run", "${payload.slug}"],`}</div>
              <div className="pl-4 text-[#A8A39A]">{`"env": {`}</div>

              <div className="pl-8 flex items-center flex-wrap gap-1 min-h-[26px]">
                <span className="text-[#93C5FD]">&quot;{primaryEnv}&quot;</span>
                <span className="text-[#A8A39A]">:</span>{' '}
                <span className="text-[#D4CFC4]">&quot;</span>

                {phase === 'placeholder' && (
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#C9C4BA] transition-all duration-300">
                    {`\${${primaryEnv}}`}
                  </span>
                )}

                {phase === 'mistake' && (
                  <span className="inline-flex items-center transition-all duration-300">
                    <span className="px-1 rounded bg-red-500/25 text-red-300 border border-red-400/50 font-bold">
                      {'${'}
                    </span>
                    <span className="text-amber-200">{sampleToken}</span>
                    <span className="px-1 rounded bg-red-500/25 text-red-300 border border-red-400/50 font-bold">
                      {'}'}
                    </span>
                  </span>
                )}

                {phase === 'removing-braces' && (
                  <span className="inline-flex items-center transition-all duration-500">
                    <span className="line-through opacity-35 text-red-400 scale-75 transition-all duration-500">
                      {'${'}
                    </span>
                    <span className="text-emerald-300 font-medium px-0.5 transition-all duration-500">
                      {sampleToken}
                    </span>
                    <span className="line-through opacity-35 text-red-400 scale-75 transition-all duration-500">
                      {'}'}
                    </span>
                  </span>
                )}

                {phase === 'valid' && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 transition-all duration-300">
                    {sampleToken}
                  </span>
                )}

                <span className="text-[#D4CFC4]">&quot;</span>
              </div>

              <div className="pl-4 text-[#A8A39A]">{`}`}</div>
              <div className="text-[#8E8A82]">{`}`}</div>
            </div>

            {/* Dynamic caption matching current animation stage */}
            <div className="flex items-center gap-2 text-xs min-h-[20px]">
              {phase === 'placeholder' && (
                <span className="text-[#A8A39A]">
                  If you skipped in the CLI, Splice writes a placeholder with curly braces.
                </span>
              )}
              {phase === 'mistake' && (
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Common mistake: leaving <code className="bg-white/10 px-1 rounded">{'${...}'}</code> wrapped around your real API key.
                </span>
              )}
              {phase === 'removing-braces' && (
                <span className="inline-flex items-center gap-1.5 text-orange-300">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  Remove <code className="bg-white/10 px-1 rounded">{'${'}</code> and <code className="bg-white/10 px-1 rounded">{'}'}</code> completely inside the quotes...
                </span>
              )}
              {phase === 'valid' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  Clean literal string <code className="bg-emerald-500/15 px-1 rounded">&quot;{sampleToken}&quot;</code> — ready for live requests!
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-achromatic-line bg-[#FAF8F5] dark:bg-[#1A1917]">
          <button
            type="button"
            onClick={handleDontShowAgain}
            className="text-xs text-achromatic-secondary hover:text-achromatic-ink transition-colors"
          >
            Don&apos;t show again
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-1.5 rounded-md bg-achromatic-ink text-achromatic-bg text-xs font-medium hover:opacity-90 transition-opacity"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
