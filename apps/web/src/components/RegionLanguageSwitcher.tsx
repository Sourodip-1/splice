'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';

export const SUPPORTED_LOCALES = [
  { code: 'en', label: 'English (US)', flag: 'US', region: 'Americas' },
  { code: 'es', label: 'Español', flag: 'ES', region: 'Europe / Latin America' },
  { code: 'ja', label: '日本語', flag: 'JP', region: 'Asia-Pacific' },
  { code: 'de', label: 'Deutsch', flag: 'DE', region: 'Europe' },
  { code: 'fr', label: 'Français', flag: 'FR', region: 'Europe' },
  { code: 'hi', label: 'हिन्दी', flag: 'IN', region: 'South Asia' },
];

export function RegionLanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLocale, setCurrentLocale] = useState('en');

  useEffect(() => {
    // Read from cookie or localStorage
    const match = document.cookie.match(/(?:^|; )splice_locale=([^;]*)/);
    if (match && match[1]) {
      setCurrentLocale(match[1]);
    } else {
      const stored = localStorage.getItem('splice_locale');
      if (stored) setCurrentLocale(stored);
    }
  }, []);

  const handleSelectLocale = (code: string) => {
    setCurrentLocale(code);
    localStorage.setItem('splice_locale', code);
    document.cookie = `splice_locale=${code}; path=/; max-age=31536000; SameSite=Lax`;
    setIsOpen(false);
  };

  const activeLang = SUPPORTED_LOCALES.find((l) => l.code === currentLocale) || SUPPORTED_LOCALES[0];

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink/40 text-[11px] font-mono text-achromatic-muted hover:text-achromatic-ink transition cursor-pointer"
        title="Change Region & Language"
      >
        <Globe className="w-3 h-3 text-saffron" />
        <span>{activeLang.label}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 bottom-full mb-2 w-56 rounded-xl border border-achromatic-border bg-achromatic-surface p-1.5 shadow-xl z-50 font-mono text-xs">
            <div className="px-2.5 py-1 text-[10px] uppercase tracking-wider text-achromatic-muted border-b border-achromatic-border mb-1">
              Select Region &amp; Language
            </div>
            {SUPPORTED_LOCALES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => handleSelectLocale(l.code)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition cursor-pointer ${
                  currentLocale === l.code
                    ? 'bg-saffron/10 text-saffron font-bold'
                    : 'text-achromatic-ink hover:bg-achromatic-bg'
                }`}
              >
                <span>{l.label}</span>
                {currentLocale === l.code && <Check className="w-3.5 h-3.5 text-saffron" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

