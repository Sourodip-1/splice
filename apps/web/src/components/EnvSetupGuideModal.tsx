'use client';

import React, { useEffect, useState } from 'react';
import { Check, AlertTriangle, Sparkles } from 'lucide-react';
import {
  ENV_GUIDE_EVENT,
  HIDE_ENV_GUIDE_KEY,
  type EnvSetupGuidePayload,
  getSampleTokenForEnv,
} from '@/lib/service-env';

type AnimPhase = 'placeholder' | 'mistake' | 'removing-braces' | 'valid';

const PHASE_DURATION_MS: Record<AnimPhase, number> = {
  placeholder: 1400,
  mistake: 2000,
  'removing-braces': 1300,
  valid: 2600,
};

const PHASE_ORDER: AnimPhase[] = ['placeholder', 'mistake', 'removing-braces', 'valid'];

export function EnvSetupGuideModal() {
  const [payload, setPayload] = useState<EnvSetupGuidePayload | null>(null);
  const [phase, setPhase] = useState<AnimPhase>('placeholder');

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

  return (
    <div
      className="fixed bottom-7 right-5 sm:right-6 z-[120] w-[calc(100vw-2.5rem)] max-w-[410px] animate-in fade-in slide-in-from-bottom-4 duration-200"
      role="dialog"
      aria-label={`Environment variable setup guide for ${payload.title}`}
    >
      <div className="relative w-full rounded-xl border border-white/15 bg-[#111110] text-[#F4F2EE] p-3.5 pb-5 shadow-2xl">
        {/* Minimal single-line title */}
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-saffron/15 text-saffron font-mono text-[10px] font-semibold">
            <Check className="w-2.5 h-2.5" />
            Copied
          </span>
          <h2 id="env-guide-title" className="text-xs font-medium text-[#E7E4DD] truncate">
            In <code className="text-white">mcp.json</code>, remove <code className="text-amber-300">{'${'}</code> and <code className="text-amber-300">{'}'}</code> for <code className="text-[#93C5FD]">{primaryEnv}</code>
          </h2>
        </div>

        {/* Compact 4-step progress pills */}
        <div className="grid grid-cols-4 gap-1 text-[10px] font-mono mb-2.5">
          <button
            type="button"
            onClick={() => setPhase('placeholder')}
            className={`px-1.5 py-1 rounded text-left truncate transition-colors cursor-pointer ${
              phase === 'placeholder' ? 'bg-white/15 text-white' : 'bg-white/5 text-[#8E8A82]'
            }`}
          >
            1. Default
          </button>
          <button
            type="button"
            onClick={() => setPhase('mistake')}
            className={`px-1.5 py-1 rounded text-left truncate transition-colors cursor-pointer ${
              phase === 'mistake' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-[#8E8A82]'
            }`}
          >
            2. No {'${ }'}
          </button>
          <button
            type="button"
            onClick={() => setPhase('removing-braces')}
            className={`px-1.5 py-1 rounded text-left truncate transition-colors cursor-pointer ${
              phase === 'removing-braces' ? 'bg-saffron/25 text-orange-300 border border-saffron/40' : 'bg-white/5 text-[#8E8A82]'
            }`}
          >
            3. Strip
          </button>
          <button
            type="button"
            onClick={() => setPhase('valid')}
            className={`px-1.5 py-1 rounded text-left truncate transition-colors cursor-pointer ${
              phase === 'valid' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-white/5 text-[#8E8A82]'
            }`}
          >
            4. Ready
          </button>
        </div>

        {/* Live animated mcp.json code snippet */}
        <div className="rounded-lg bg-[#0B0B0A] border border-white/10 px-3 py-2.5 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-[#8E8A82]">{`"${payload.slug}": {`}</div>
          <div className="pl-3.5 text-[#A8A39A]">{`"command": "npx",`}</div>
          <div className="pl-3.5 text-[#A8A39A]">{`"args": ["-y", "@splice-mcp/splice", "run", "${payload.slug}"],`}</div>
          <div className="pl-3.5 text-[#A8A39A]">{`"env": {`}</div>

          <div className="pl-7 flex items-center flex-wrap gap-0.5 min-h-[24px]">
            <span className="text-[#93C5FD]">&quot;{primaryEnv}&quot;</span>
            <span className="text-[#A8A39A]">:</span>{' '}
            <span className="text-[#D4CFC4]">&quot;</span>

            {phase === 'placeholder' && (
              <span className="px-1 py-0.5 rounded bg-white/10 text-[#C9C4BA] transition-all duration-300">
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
              <span className="px-1 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 transition-all duration-300">
                {sampleToken}
              </span>
            )}

            <span className="text-[#D4CFC4]">&quot;</span>
          </div>

          <div className="pl-3.5 text-[#A8A39A]">{`}`}</div>
          <div className="text-[#8E8A82]">{`}`}</div>
        </div>

        {/* 1-line dynamic status + subtle dismiss link */}
        <div className="mt-2.5 flex items-center justify-between gap-3 text-[11px] min-h-[18px]">
          <div className="truncate">
            {phase === 'placeholder' && (
              <span className="text-[#A8A39A]">Placeholder includes braces by default.</span>
            )}
            {phase === 'mistake' && (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                Don&apos;t leave <code className="bg-white/10 px-1 rounded">{'${...}'}</code> around your key.
              </span>
            )}
            {phase === 'removing-braces' && (
              <span className="inline-flex items-center gap-1 text-orange-300">
                <Sparkles className="w-3 h-3 shrink-0" />
                Remove <code className="bg-white/10 px-1 rounded">{'${'}</code> and <code className="bg-white/10 px-1 rounded">{'}'}</code> completely...
              </span>
            )}
            {phase === 'valid' && (
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Check className="w-3 h-3 shrink-0" />
                Clean key inside quotes — ready!
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleDontShowAgain}
            className="text-[10px] text-[#78746C] hover:text-[#D4CFC4] transition-colors shrink-0 pr-20 cursor-pointer"
          >
            Don&apos;t show again
          </button>
        </div>

        {/* Smartly overlapping Done button on bottom-right corner */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute -bottom-3 right-3 px-4 py-1 rounded-full bg-saffron hover:bg-saffron/90 text-white text-xs font-semibold shadow-lg border border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
