'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { JaliMark } from '@/components/svg/JaliLogo';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';

export function Footer() {
  const [isSplashOpen, setIsSplashOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-achromatic-border bg-achromatic-bg py-12 text-achromatic-muted text-xs font-mono">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <JaliMark className="h-5 w-5 text-saffron shrink-0" />
            <div className="flex flex-col">
              <span className="font-bold text-achromatic-ink tracking-tight">Splice by Postpipe</span>
              <span className="text-[11px] text-achromatic-muted">The Registry & Engine for Sub-1.5k Token MCPs.</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <Link href="/store" className="hover:text-achromatic-ink transition">
              Registry
            </Link>
            <Link href="/signup" className="hover:text-achromatic-ink transition">
              Sign Up
            </Link>
            <Link href="/playground" className="hover:text-achromatic-ink transition">
              Agent Playground
            </Link>
            <a
              href="https://github.com/postpipe/splice"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-achromatic-ink transition"
            >
              GitHub
            </a>
            <button
              onClick={() => setIsSplashOpen(true)}
              className="px-2 py-1 border border-achromatic-border hover:border-achromatic-ink text-saffron transition text-[11px] cursor-pointer"
            >
              ↺ Replay Splash
            </button>
          </div>

          <div className="text-[11px] text-achromatic-muted">
            <span>Air-Gapped QuickJS Isolate · Apache-2.0</span>
          </div>
        </div>
      </footer>

      {/* Entry Splash Modal / Replay */}
      {isSplashOpen && (
        <SpliceSplashScreen onComplete={() => setIsSplashOpen(false)} />
      )}
    </>
  );
}
