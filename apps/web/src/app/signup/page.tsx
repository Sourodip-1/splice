'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { SpliceLoader } from '@/components/SpliceLoader';
import { JaliMark } from '@/components/svg/JaliLogo';
import { JaliDivider } from '@/components/svg/JaliDivider';
import { HeroLotusStar } from '@/components/svg/HeroLotusDome';
import { ArrowRight, Check, Github, Shield, Zap } from 'lucide-react';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <>
      {/* Animated Splash Screen for /signup */}
      <SpliceSplashScreen />

      <div className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 px-6 sm:px-8">
        <div className="relative z-10 max-w-md w-full mx-auto">
          {/* Top Brand Mark */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center p-3 rounded-full hover:opacity-85 transition"
              title="Return to Home"
            >
              <JaliMark className="h-10 w-10 text-current" />
            </Link>

            <div className="flex items-center justify-center gap-2 mt-4">
              <HeroLotusStar className="w-5 h-5 text-saffron" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-saffron font-semibold">
                Autonomous MCP Registry
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-achromatic-ink mt-2 tracking-tight">
              Join the Registry
            </h1>
            <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-2 leading-relaxed">
              Publish, test, and run thin Model Context Protocol servers consuming{' '}
              <strong className="text-achromatic-ink font-medium">under 380 tokens</strong>.
            </p>
          </div>

          {/* Form Card */}
          <div className="border border-achromatic-border bg-achromatic-surface/80 backdrop-blur-xs p-6 sm:p-8 shadow-xs rounded-xs">
            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-saffron/10 border border-saffron/30 text-saffron flex items-center justify-center mx-auto mb-4">
                  <Check className="h-6 w-6 text-saffron" />
                </div>
                <h3 className="font-editorial text-xl text-achromatic-ink font-normal">
                  Check your inbox
                </h3>
                <p className="font-sans text-xs text-achromatic-muted mt-2 leading-relaxed">
                  We sent a magic sign-in link to <strong className="text-achromatic-ink font-mono">{email}</strong>. Click the link to activate your developer session.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-xs text-saffron hover:underline font-mono"
                >
                  &larr; Use a different email
                </button>
              </div>
            ) : (
              <>
                {/* GitHub OAuth Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitting(true);
                    setTimeout(() => {
                      setIsSubmitting(false);
                      setIsSubmitted(true);
                    }, 1000);
                  }}
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink font-sans text-xs sm:text-sm font-medium transition cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <SpliceLoader className="h-4 w-4 text-achromatic-ink" />
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    <>
                      <Github className="h-4 w-4" />
                      <span>Continue with GitHub</span>
                    </>
                  )}
                </button>

                {/* Divider */}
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

                {/* Email Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono text-achromatic-muted mb-1.5"
                    >
                      Developer Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@company.com"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-ink focus:outline-none focus:border-saffron transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-saffron hover:bg-saffron-hover text-white text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60 shadow-none"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <SpliceLoader className="h-4 w-4" />
                        <span>Sending Link...</span>
                      </div>
                    ) : (
                      <>
                        <span>Continue with Email</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* CLI Quick Sync Info */}
                <div className="mt-6 pt-5 border-t border-achromatic-border text-center">
                  <p className="font-mono text-[11px] text-achromatic-muted">
                    Prefer terminal authentication?
                  </p>
                  <code className="inline-block mt-1.5 px-3 py-1 bg-achromatic-bg border border-achromatic-border text-[11px] font-mono text-achromatic-ink">
                    <span className="text-saffron">$</span> npx @postpipe/splice login
                  </code>
                </div>
              </>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="mt-8 flex items-center justify-center gap-6 text-[11px] font-mono text-achromatic-muted">
            <span className="flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-saffron" />
              <span>Under 380 tokens</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3 w-3 text-emerald-500" />
              <span>Air-Gapped QuickJS</span>
            </span>
          </div>

          {/* Footer Back Link */}
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
            >
              &larr; Back to home
            </Link>
          </div>
        </div>

        <JaliDivider className="mt-16" />
      </div>
    </>
  );
}

