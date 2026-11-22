'use client';

import React, { useState, useEffect } from 'react';
import { Type, Check } from 'lucide-react';

const FONT_OPTIONS = [
  { id: 'playfair', name: 'Editorial Luxury', preview: 'Playfair Display' },
  { id: 'instrument', name: 'Sarvam Classic', preview: 'Instrument Serif' },
  { id: 'modern', name: 'Modern Tech', preview: 'Jakarta Sans' },
];

export function FontToggle() {
  const [currentFont, setCurrentFont] = useState('playfair');
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('splice-font') || 'playfair';
    setCurrentFont(saved);
    document.documentElement.setAttribute('data-font', saved);
  }, []);

  const selectFont = (fontId: string) => {
    setCurrentFont(fontId);
    document.documentElement.setAttribute('data-font', fontId);
    localStorage.setItem('splice-font', fontId);
    setIsOpen(false);
  };

  if (!mounted) {
    return (
      <div className="w-8 h-8 rounded-full border border-achromatic-border bg-achromatic-surface" />
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 px-2.5 rounded-full border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink transition flex items-center gap-1.5 cursor-pointer text-xs font-mono"
        title="Change Typography Design"
        aria-label="Font Design Switcher"
      >
        <Type className="h-3.5 w-3.5 text-saffron" />
        <span className="hidden sm:inline text-[11px] font-medium capitalize">
          {currentFont === 'playfair' ? 'Editorial' : currentFont === 'instrument' ? 'Sarvam' : 'Modern'}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-10 z-50 w-52 border border-achromatic-border bg-achromatic-surface py-1 text-xs font-sans shadow-none">
            <div className="px-3 py-1.5 border-b border-achromatic-border text-[10px] font-mono text-achromatic-muted uppercase tracking-wider">
              Typography Design
            </div>
            {FONT_OPTIONS.map((f) => (
              <button
                key={f.id}
                onClick={() => selectFont(f.id)}
                className={`w-full px-3 py-2 text-left flex items-center justify-between transition hover:bg-achromatic-elevated cursor-pointer ${
                  currentFont === f.id ? 'font-bold text-achromatic-ink bg-achromatic-elevated' : 'text-achromatic-muted'
                }`}
              >
                <div>
                  <div className="text-xs">{f.name}</div>
                  <div className="text-[10px] text-achromatic-muted opacity-80 font-mono">{f.preview}</div>
                </div>
                {currentFont === f.id && <Check className="h-3.5 w-3.5 text-saffron" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

