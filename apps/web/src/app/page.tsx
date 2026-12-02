'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal, ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ProtocolThreeToolsSection from '@/components/ProtocolThreeToolsSection';
import { HeroLotusDome, HeroLotusStar } from '@/components/svg/HeroLotusDome';
import { JharokhaMeridianDivider } from '@/components/svg/JharokhaMeridianDivider';
import { KolamKnotDivider } from '@/components/svg/KolamKnotDivider';
import { FeaturedSplicesSection } from '@/components/FeaturedSplicesSection';
import { ZariButton, KolamButton } from '@/components/CraftButtons';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { ToranPavilionCard } from '@/components/svg/ToranPavilionCard';
import { EtherealSmokeShader } from '@/components/ui/ethereal-smoke-shader';
import { useAuth } from '@/context/AuthContext';
import { rubberySpring, bouncySpring, smoothSpring, staggerContainerVariants } from '@/lib/animate-ui';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [copiedCli, setCopiedCli] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    const checkTheme = () => {
      setIsDarkTheme(document.documentElement.classList.contains('dark'));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx @splice-mcp/splice serve ./internal-api.json --port 8080 --safe-only');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="relative">
      {/* Editorial Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16 pb-20 text-center overflow-hidden">
        {/* Background Spirograph Lotus Dome Framing the Headline */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-center pointer-events-none overflow-hidden select-none z-0">
          <HeroLotusDome className="w-full max-w-5xl mx-auto h-auto text-achromatic-ink opacity-65 dark:opacity-75" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={smoothSpring}
            className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-achromatic-ink leading-[1.12]"
          >
            {/* Perfectly Symmetrical 3-Column Grid guarantees the Star is at EXACTLY 50% dead-center of the Dome Apex */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 md:gap-4 w-full">
              <span className="text-right whitespace-nowrap">The Registry</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 align-middle shrink-0 mx-auto select-none pointer-events-none">
                <HeroLotusStar className="w-full h-full" />
              </div>
              <span className="text-left whitespace-nowrap">Engine for</span>
            </div>
            <span className="block text-saffron font-editorial font-semibold tracking-[-0.03em] mt-1 text-center">
              Thin MCPs
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothSpring, delay: 0.1 }}
            className="mt-6 max-w-2xl mx-auto font-sans text-sm sm:text-base text-achromatic-muted leading-relaxed"
          >
            Stop dumping 50,000 tokens of JSON schemas into your model. Splice compiles your entire API into a{' '}
            <strong className="text-achromatic-ink font-medium">3-tool Code Mode server</strong> consuming{' '}
            <span className="text-saffron font-medium">under 380 tokens.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothSpring, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <ZariButton href="/store">
              Browse 1,028+ Store
            </ZariButton>
            <KolamButton href="/cowork">
              <span>Open CoWork</span>
            </KolamButton>
            <KolamButton href="/docs" className="font-mono">
              <span className="text-saffron font-bold">&gt;_</span>
              <span>Documentation</span>
            </KolamButton>
          </motion.div>
        </div>
      </section>

      {/* Jharokha Meridian Divider: Hero → Marquee */}
      <div className="mx-auto max-w-7xl px-6 my-4 sm:my-6">
        <JharokhaMeridianDivider />
      </div>

      {/* Featured Catalog & Pre-Compiled Thin Splices Showcase */}
      <FeaturedSplicesSection />

      {/* Kolam Knot Divider — Editorial Chapter Break: Catalog → Protocol */}
      <div className="mx-auto max-w-7xl px-6 my-4 sm:my-6">
        <KolamKnotDivider />
      </div>

      {/* 3-Tool Protocol Explorer (Modeled after Image 1) */}
      <section id="protocol" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <ProtocolThreeToolsSection />
      </section>

      {/* Editorial Hairline Divider */}
      <div className="mx-auto max-w-7xl px-6 my-4">
        <div className="border-t border-black/[0.06] dark:border-white/[0.06]" />
      </div>

      {/* CoWork & Air-Gapped CLI Section — Toran Pavilion Architectural Showcase */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Direct Engineering Typography */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-achromatic-ink leading-[1.12]">
              Local sandboxes for{' '}
              <span className="text-saffron font-editorial">multi-API agents.</span>
            </h2>

            <p className="text-sm sm:text-base text-achromatic-muted font-sans leading-relaxed max-w-lg">
              Run Stripe, Slack, and GitHub inside one QuickJS isolate. API keys stay in your local{' '}
              <code className="font-mono text-xs text-achromatic-ink">.env</code> while agents call tools in under 1,500 tokens.
            </p>

            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="text-[10px] text-achromatic-muted">Built for</span>
              <span className="text-[10px] font-bold text-saffron">🇮🇳 India</span>
            </div>

            {/* Clean Hairline Spec Strip (Zero generic stat boxes) */}
            <div className="pt-5 border-t border-achromatic-border grid grid-cols-2 gap-6 font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-achromatic-muted block">Runtime</span>
                <strong className="text-sm text-achromatic-ink font-semibold mt-1 block">QuickJS Isolate</strong>
                <span className="text-[11px] text-achromatic-muted">150ms ceiling · 16MB heap</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-achromatic-muted block">Credentials</span>
                <strong className="text-sm text-achromatic-ink font-semibold mt-1 block">Proxy-Injected</strong>
                <span className="text-[11px] text-achromatic-muted">Keys never enter LLM context</span>
              </div>
            </div>

            {/* Actions: Direct CoWork Explore + Clean CLI Snippet */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/cowork"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition shadow-xs cursor-pointer"
              >
                <span>Explore CoWork</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink">
                <span className="text-saffron font-bold">&gt;</span>
                <code className="text-achromatic-muted truncate max-w-[200px] sm:max-w-none">
                  npx @splice-mcp/splice run fullstack-nextjs-postgres
                </code>
                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="p-1 hover:text-saffron text-achromatic-muted transition cursor-pointer"
                  title="Copy command"
                >
                  {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Majestic Toran Pavilion Artwork Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[560px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-[#E29BA8]/10 group transition-all duration-300 hover:shadow-saffron/5">
              <ToranPavilionCard className="w-full h-auto object-cover transform transition-transform duration-500 ease-out group-hover:scale-[1.01]" />
            </div>
          </div>
        </div>
      </section>

      {/* Wide Bottom CTA Banner with Ethereal Smoke Shader (Bottom-Center Origin) */}
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:pb-24">
        <div
          className={`relative w-full min-h-[340px] sm:min-h-[380px] rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center text-center px-6 py-16 transition-colors duration-300 border ${
            isDarkTheme
              ? 'border-white/10 bg-[#090705]'
              : 'border-[#E7DFD3] bg-[#FFF7ED]'
          }`}
        >
          <div className="absolute inset-0 z-0">
            <EtherealSmokeShader
              key={isDarkTheme ? 'smoke-dark' : 'smoke-light'}
              preset="solar-flare"
              origin="bottom"
              originX={0.5}
              originY={1.0}
              coreColor={isDarkTheme ? '#fffbeb' : '#ffffff'}
              smokeColor={isDarkTheme ? '#f59e0b' : '#ea580c'}
              atmoColor={isDarkTheme ? '#451a03' : '#fed7aa'}
              bgColor={isDarkTheme ? '#090705' : '#fff7ed'}
              intensity={1.15}
              spread={1.5}
              turbulence={1.1}
              speed={0.85}
              mouseSpread={0.95}
              trailWidth={24}
              trailLinger={1.6}
              grain={0.03}
              vignette={isDarkTheme ? 0.45 : 0.08}
              interactive={true}
              className="w-full h-full"
            />
          </div>

          {/* Subtle center radial scrim so text stays crisp in both light & dark themes */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background: isDarkTheme
                ? 'radial-gradient(ellipse 62% 58% at 50% 48%, rgba(9,7,5,0.42) 0%, rgba(9,7,5,0.18) 55%, rgba(9,7,5,0) 100%)'
                : 'radial-gradient(ellipse 62% 58% at 50% 48%, rgba(255,247,237,0.68) 0%, rgba(255,247,237,0.28) 58%, rgba(255,247,237,0) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5 pointer-events-none">
            <h2
              className={`font-editorial text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.12] ${
                isDarkTheme
                  ? 'text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]'
                  : 'text-[#141413]'
              }`}
            >
              Copy any MCP.{' '}
              <span className={isDarkTheme ? 'text-amber-300' : 'text-saffron'}>
                Ship in seconds.
              </span>
            </h2>

            <p
              className={`text-sm sm:text-base font-sans max-w-lg mx-auto ${
                isDarkTheme
                  ? 'text-zinc-100/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]'
                  : 'text-[#3F3D38]'
              }`}
            >
              No signup required to browse or copy CLI configs. Sign in to publish servers and compose CoWork bundles.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
              <Link
                href={isAuthenticated ? '/dashboard' : '/signup?redirect=/dashboard'}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-saffron bg-saffron text-white text-xs font-mono font-semibold hover:bg-saffron/90 transition shadow-lg cursor-pointer"
              >
                <span>{isAuthenticated ? 'Open Dashboard' : 'Join Splice'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/store"
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border backdrop-blur-md text-xs font-mono font-medium transition cursor-pointer shadow-lg ${
                  isDarkTheme
                    ? 'border-white/25 bg-black/50 text-white hover:bg-black/70'
                    : 'border-black/15 bg-white/80 text-[#141413] hover:bg-white'
                }`}
              >
                <span>Explore MCP Store</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
