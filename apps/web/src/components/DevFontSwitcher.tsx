'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Type, Check, ChevronDown } from 'lucide-react';

export type FontPresetId = 'sharp' | 'technical' | 'utilitarian' | 'editorial' | 'swiss' | 'mono';

interface FontPreset {
  id: FontPresetId;
  shortLabel: string;
  name: string;
  stack: string;
}

const FONT_PRESETS: FontPreset[] = [
  {
    id: 'sharp',
    shortLabel: 'Sharp',
    name: '01 · Sharp & Modern',
    stack: 'Plus Jakarta · Inter · JetBrains Mono',
  },
  {
    id: 'technical',
    shortLabel: 'Tech',
    name: '02 · High-Craft Technical',
    stack: 'Space Grotesk · IBM Plex Sans/Mono',
  },
  {
    id: 'utilitarian',
    shortLabel: 'CLI',
    name: '03 · Ultra-Utilitarian',
    stack: 'Geist Sans · Space Mono',
  },
  {
    id: 'editorial',
    shortLabel: 'Serif',
    name: '04 · Editorial Serif',
    stack: 'Instrument Serif · Plus Jakarta',
  },
  {
    id: 'swiss',
    shortLabel: 'Swiss',
    name: '05 · Swiss Grotesque',
    stack: 'Syne · DM Sans · Fira Code',
  },
  {
    id: 'mono',
    shortLabel: 'Mono',
    name: '06 · Terminal Mono',
    stack: 'JetBrains Mono · Inter',
  },
];

export function DevFontSwitcher() {
  const [preset, setPreset] = useState<FontPresetId>('sharp');
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('splice-font') as FontPresetId | null;
    if (saved && FONT_PRESETS.some((p) => p.id === saved)) {
      setPreset(saved);
      document.documentElement.setAttribute('data-font', saved);
    } else {
      document.documentElement.setAttribute('data-font', 'sharp');
    }

    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectPreset = (id: FontPresetId) => {
    setPreset(id);
    document.documentElement.setAttribute('data-font', id);
    localStorage.setItem('splice-font', id);
    setIsOpen(false);
  };

  const current = FONT_PRESETS.find((p) => p.id === preset) || FONT_PRESETS[0];

  if (!mounted) {
    return (
      <div className="h-8 w-20 rounded-full border border-achromatic-border bg-achromatic-surface" />
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-achromatic-border bg-achromatic-surface hover:border-saffron/40 text-[11px] font-mono text-achromatic-ink transition cursor-pointer"
        title="Dev Font Switcher"
      >
        <Type className="w-3 h-3 text-saffron shrink-0" />
        <span className="font-semibold">{current.shortLabel}</span>
        <ChevronDown className={`w-3 h-3 text-achromatic-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-achromatic-border bg-achromatic-surface p-1.5 shadow-xl z-50">
          <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-achromatic-muted border-b border-achromatic-border mb-1">
            Dev Typography Preset
          </div>
          {FONT_PRESETS.map((p) => {
            const active = p.id === preset;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                className={`w-full flex items-start justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition cursor-pointer ${
                  active
                    ? 'bg-saffron/10 text-saffron'
                    : 'text-achromatic-ink hover:bg-achromatic-bg'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono font-semibold truncate">{p.name}</div>
                  <div className="text-[10px] font-mono text-achromatic-muted truncate mt-0.5">
                    {p.stack}
                  </div>
                </div>
                {active && <Check className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

