'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Cookie, X } from 'lucide-react';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('splice_cookie_consent');
    if (!consent) {
      // Delay showing banner slightly for smooth initial page load
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('splice_cookie_consent', 'all');
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('splice_cookie_consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface/95 backdrop-blur-md shadow-2xl text-achromatic-ink space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Cookie className="w-4 h-4 text-saffron shrink-0" />
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
              Privacy &amp; Cookie Preferences
            </h4>
          </div>
          <button
            type="button"
            onClick={handleEssentialOnly}
            className="text-achromatic-muted hover:text-achromatic-ink transition p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
          We use necessary cookies to remember your authenticated session, local workspace configurations, and language preferences. Review our{' '}
          <Link href="/cookies" className="text-saffron underline hover:no-underline font-medium">
            Cookie Policy
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-saffron underline hover:no-underline font-medium">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="flex items-center justify-end gap-2 pt-1 font-mono text-xs">
          <button
            type="button"
            onClick={handleEssentialOnly}
            className="px-3 py-1.5 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-1.5 rounded-lg border border-saffron bg-saffron text-white hover:bg-saffron/90 transition cursor-pointer font-medium shadow-2xs"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

