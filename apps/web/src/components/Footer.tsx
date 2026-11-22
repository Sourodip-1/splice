'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { JaliMark } from '@/components/svg/JaliLogo';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { rubberySpring } from '@/lib/animate-ui';

export function Footer() {
  const [isSplashOpen, setIsSplashOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-achromatic-border bg-achromatic-bg py-12 text-achromatic-muted text-xs font-mono">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: [-4, 4, 0], scale: 1.15, transition: rubberySpring }}
              className="cursor-pointer"
            >
              <JaliMark className="h-5 w-5 text-saffron shrink-0" />
            </motion.div>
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
            <motion.button
              whileHover={{ scale: 1.06, y: -1, transition: rubberySpring }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsSplashOpen(true)}
              className="px-2 py-1 border border-achromatic-border hover:border-achromatic-ink text-saffron transition text-[11px] cursor-pointer shadow-sm"
            >
              ↺ Replay Splash
            </motion.button>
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
