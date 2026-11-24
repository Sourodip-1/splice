'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { SpliceSplashScreen } from '@/components/SpliceSplashScreen';
import { SpliceLoader } from '@/components/SpliceLoader';
import { JaliMark } from '@/components/svg/JaliLogo';
import { GoogleIcon } from '@/components/svg/GoogleIcon';
import { ArrowRight, Check, Github, Shield, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LotusButton } from '@/components/CraftButtons';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/cowork';

  const { user, isAuthenticated, loginWithGoogle, loginWithGithub, loginWithEmail, logout } = useAuth();

  const [email, setEmail] = useState('');
  const [authProviderLoading, setAuthProviderLoading] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGoogleLogin = async () => {
    try {
      setAuthProviderLoading('google');
      setErrorMsg('');
      const loggedUser = await loginWithGoogle();
      if (loggedUser) {
        router.push(redirectTarget);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Google authentication failed');
    } finally {
      setAuthProviderLoading(null);
    }
  };

  const handleGithubLogin = async () => {
    try {
      setAuthProviderLoading('github');
      setErrorMsg('');
      const loggedUser = await loginWithGithub();
      if (loggedUser) {
        router.push(redirectTarget);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'GitHub authentication failed');
    } finally {
      setAuthProviderLoading(null);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      setAuthProviderLoading('email');
      setErrorMsg('');
      const loggedUser = await loginWithEmail(email);
      if (loggedUser) {
        router.push(redirectTarget);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Email authentication failed');
    } finally {
      setAuthProviderLoading(null);
    }
  };

  return (
    <>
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
              <span className="h-1.5 w-1.5 rotate-45 bg-saffron shrink-0" />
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
          <div className="border border-achromatic-border bg-achromatic-surface p-6 sm:p-8 shadow-xs rounded-2xl">
            {isAuthenticated && user ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-12 h-12 rounded-full bg-saffron/10 border border-saffron/30 text-saffron flex items-center justify-center mx-auto">
                  <Check className="h-6 w-6 text-saffron" />
                </div>
                <div>
                  <h3 className="font-editorial text-xl text-achromatic-ink font-normal">
                    Welcome back, {user.name}
                  </h3>
                  <p className="font-mono text-xs text-achromatic-muted mt-1">{user.email}</p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <LotusButton href={redirectTarget} className="w-full justify-center">
                    Continue to {redirectTarget === '/cowork' ? 'CoWork Studio' : 'Workspace'}
                  </LotusButton>

                  <button
                    onClick={() => logout()}
                    className="w-full py-2 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <>
                {errorMsg && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-lg font-mono">
                    {errorMsg}
                  </div>
                )}

                {/* OAuth Provider Buttons */}
                <div className="space-y-2.5">
                  {/* Google OAuth Button */}
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={Boolean(authProviderLoading)}
                    className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-sans text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer disabled:opacity-50"
                  >
                    {authProviderLoading === 'google' ? (
                      <div className="flex items-center gap-2">
                        <SpliceLoader className="h-4 w-4 text-achromatic-ink" />
                        <span>Connecting to Google...</span>
                      </div>
                    ) : (
                      <>
                        <GoogleIcon className="h-4 w-4 shrink-0" />
                        <span>Continue with Google</span>
                      </>
                    )}
                  </button>

                  {/* GitHub OAuth Button */}
                  <button
                    type="button"
                    onClick={handleGithubLogin}
                    disabled={Boolean(authProviderLoading)}
                    className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 border border-achromatic-border bg-achromatic-bg hover:border-achromatic-ink text-achromatic-ink font-sans text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer disabled:opacity-50"
                  >
                    {authProviderLoading === 'github' ? (
                      <div className="flex items-center gap-2">
                        <SpliceLoader className="h-4 w-4 text-achromatic-ink" />
                        <span>Connecting to GitHub...</span>
                      </div>
                    ) : (
                      <>
                        <Github className="h-4 w-4 shrink-0" />
                        <span>Continue with GitHub</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Divider */}
                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-achromatic-border" />
                  </div>
                  <div className="relative inline-flex items-center gap-1.5 px-3 bg-achromatic-surface text-[10px] font-mono text-achromatic-muted uppercase tracking-wider">
                    <span className="w-1 h-1 rounded-full bg-saffron" />
                    <span>or developer email</span>
                    <span className="w-1 h-1 rounded-full bg-saffron" />
                  </div>
                </div>

                {/* Email Form */}
                <form onSubmit={handleEmailSubmit} className="space-y-4">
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
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono border border-achromatic-border bg-achromatic-bg text-achromatic-ink rounded-xl focus:outline-none focus:border-saffron transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={Boolean(authProviderLoading)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-saffron hover:bg-saffron-hover text-white text-xs sm:text-sm font-semibold rounded-xl transition cursor-pointer disabled:opacity-60 shadow-none"
                  >
                    {authProviderLoading === 'email' ? (
                      <div className="flex items-center gap-2">
                        <SpliceLoader className="h-4 w-4 text-white" />
                        <span>Authenticating...</span>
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
                  <code className="inline-block mt-1.5 px-3 py-1 bg-achromatic-bg border border-achromatic-border rounded-lg text-[11px] font-mono text-achromatic-ink">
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
      </div>
    </>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs">Loading...</div>}>
      <SignupContent />
    </Suspense>
  );
}
