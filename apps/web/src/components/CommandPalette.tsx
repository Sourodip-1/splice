'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  Compass,
  Store,
  BookOpen,
  LayoutDashboard,
  Plus,
  Layers,
  SunMoon,
  Terminal,
  CornerDownLeft,
  Bookmark,
  BarChart3,
} from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  section: 'Navigate' | 'Actions';
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('splice:open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('splice:open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-store',
        label: 'MCP Store',
        section: 'Navigate',
        hint: '/store',
        icon: Store,
        run: () => router.push('/store'),
      },
      {
        id: 'nav-cowork',
        label: 'CoWork Bundles',
        section: 'Navigate',
        hint: '/cowork',
        icon: Compass,
        run: () => router.push('/cowork'),
      },
      {
        id: 'nav-docs',
        label: 'Documentation',
        section: 'Navigate',
        hint: '/docs',
        icon: BookOpen,
        run: () => router.push('/docs'),
      },
      {
        id: 'nav-dashboard',
        label: 'Dashboard Overview',
        section: 'Navigate',
        hint: '/dashboard',
        icon: LayoutDashboard,
        run: () => router.push('/dashboard'),
      },
      {
        id: 'nav-saved',
        label: 'Saved Library',
        section: 'Navigate',
        hint: '/dashboard/saved',
        icon: Bookmark,
        run: () => router.push('/dashboard/saved'),
      },
      {
        id: 'nav-analytics',
        label: 'Analytics',
        section: 'Navigate',
        hint: '/dashboard/analytics',
        icon: BarChart3,
        run: () => router.push('/dashboard/analytics'),
      },
      {
        id: 'act-new-bundle',
        label: 'Create CoWork Bundle',
        section: 'Actions',
        hint: 'New',
        icon: Layers,
        run: () => router.push('/dashboard/bundles/new'),
      },
      {
        id: 'act-new-mcp',
        label: 'Submit MCP Server',
        section: 'Actions',
        hint: 'New',
        icon: Plus,
        run: () => router.push('/dashboard/mcps/new'),
      },
      {
        id: 'act-copy-cli',
        label: 'Copy CLI Quickstart (npx @splice-mcp/splice add stripe)',
        section: 'Actions',
        hint: 'Copy',
        icon: Terminal,
        run: () => {
          navigator.clipboard?.writeText('npx @splice-mcp/splice add stripe');
        },
      },
      {
        id: 'act-toggle-theme',
        label: 'Toggle Light / Dark Theme',
        section: 'Actions',
        hint: 'Theme',
        icon: SunMoon,
        run: () => {
          const isDark = document.documentElement.classList.toggle('dark');
          localStorage.setItem('splice-theme', isDark ? 'dark' : 'light');
          window.dispatchEvent(new Event('storage'));
        },
      },
    ],
    [router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
      setOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: SMOOTH_EASE }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
            className="w-full max-w-lg rounded-2xl border border-achromatic-border bg-achromatic-surface text-achromatic-ink shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-achromatic-border">
              <Search className="w-4 h-4 text-achromatic-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or jump to..."
                className="w-full bg-transparent text-sm font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none"
              />
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-achromatic-border text-achromatic-muted shrink-0">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto py-1.5">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs font-mono text-achromatic-muted">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        setOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-xs transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-achromatic-bg text-achromatic-ink'
                          : 'text-achromatic-muted hover:text-achromatic-ink'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-saffron' : 'text-achromatic-muted'
                          }`}
                        />
                        <span className="font-sans text-sm truncate">{item.label}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.hint && (
                          <span className="text-[11px] font-mono text-achromatic-muted">
                            {item.hint}
                          </span>
                        )}
                        {active && <CornerDownLeft className="w-3.5 h-3.5 text-saffron" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-achromatic-border bg-achromatic-bg/50 flex items-center justify-between text-[11px] font-mono text-achromatic-muted">
              <span>Navigate with ↑ ↓</span>
              <span>⌘K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

