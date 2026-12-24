'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Cpu, Layers, ArrowRight, CornerDownLeft } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { SpliceLoader } from '@/components/SpliceLoader';

interface SuggestionItem {
  id: string;
  slug?: string;
  name?: string;
  title?: string;
  type: 'mcp' | 'bundle';
  category: string;
  shortDescription: string;
  publisherName?: string;
}

interface MarketplaceSearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onSearchSubmit?: (val: string) => void;
  placeholder?: string;
}

export function MarketplaceSearchBar({
  value,
  onChange,
  onSearchSubmit,
  placeholder = 'Search bundles, MCPs, tools (e.g. stripe, linear, docker)...',
}: MarketplaceSearchBarProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  // Global hotkey '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search suggestions fetch
  useEffect(() => {
    if (!value || value.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/marketplace/search/suggestions?q=${encodeURIComponent(value.trim())}`);
        if (res.ok) {
          const data = await res.json();
          const items: SuggestionItem[] = [
            ...(data.mcps || []).map((m: any) => ({ ...m, type: 'mcp' as const })),
            ...(data.bundles || []).map((b: any) => ({ ...b, type: 'bundle' as const })),
          ];
          setSuggestions(items);
          setIsOpen(items.length > 0);
          setSelectedIndex(-1);
        }
      } catch (err) {
        console.error('Failed to fetch search suggestions:', err);
      } finally {
        setIsLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (isOpen && selectedIndex >= 0 && suggestions[selectedIndex]) {
        const item = suggestions[selectedIndex];
        handleSelectItem(item);
      } else {
        setIsOpen(false);
        onSearchSubmit?.(value);
      }
    }
  };

  const handleSelectItem = (item: SuggestionItem) => {
    setIsOpen(false);
    if (item.type === 'mcp') {
      router.push(`/cowork/mcp/${item.slug || item.id}`);
    } else {
      router.push(`/cowork/bundle/${item.id}`);
    }
  };

  const clearSearch = () => {
    onChange('');
    setSuggestions([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-3xl">
      <div className="relative flex items-center">
        <div className="absolute left-3 pointer-events-none text-achromatic-muted flex items-center">
          <Search className="w-3.5 h-3.5" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="h-9 w-full pl-9 pr-16 bg-achromatic-surface border border-achromatic-border rounded-lg text-xs font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-achromatic-ink/35 transition-colors"
        />

        <div className="absolute right-3.5 flex items-center gap-2">
          {value ? (
            <button
              type="button"
              onClick={clearSearch}
              className="p-1 text-achromatic-muted hover:text-achromatic-ink rounded-md transition cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-achromatic-border bg-achromatic-bg text-[10px] font-mono text-achromatic-muted">
              /
            </kbd>
          )}

          {isLoading && (
            <SpliceLoader className="w-4 h-4 shrink-0" />
          )}
        </div>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-achromatic-surface border border-achromatic-border rounded-xl shadow-xl overflow-hidden py-2"
        >
          <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-achromatic-muted border-b border-achromatic-border flex items-center justify-between">
            <span>Marketplace Suggestions</span>
            <span className="flex items-center gap-1 text-[10px]">
              <CornerDownLeft className="w-3 h-3" /> to select
            </span>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {suggestions.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const displayName = item.name || item.title || item.slug || 'Untitled';
              const iconKey = item.slug || (displayName.toLowerCase().includes('docker') ? 'docker' : 'mcp');

              return (
                <div
                  key={`${item.type}-${item.id}`}
                  onClick={() => handleSelectItem(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition ${
                    isSelected
                      ? 'bg-achromatic-elevated text-achromatic-ink'
                      : 'hover:bg-achromatic-bg text-achromatic-ink'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-lg border border-achromatic-border bg-achromatic-bg flex items-center justify-center shrink-0">
                      {item.type === 'mcp' ? (
                        getMcpIcon(iconKey, 'w-4 h-4')
                      ) : (
                        <Layers className="w-4 h-4 text-achromatic-ink" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold truncate">
                          {displayName}
                        </span>
                        <span className="px-1.5 py-0.2 rounded border border-achromatic-border text-[10px] font-mono text-achromatic-muted shrink-0">
                          {item.type === 'mcp' ? 'MCP' : 'Bundle'}
                        </span>
                        {item.category && (
                          <span className="text-[10px] font-sans text-achromatic-muted truncate hidden sm:inline">
                            in {item.category}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-sans text-achromatic-muted truncate max-w-md">
                        {item.shortDescription || 'No description provided'}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-achromatic-ink' : 'text-achromatic-muted'}`} />
                </div>
              );
            })}
          </div>

          <div className="p-2 border-t border-achromatic-border bg-achromatic-bg/50 flex items-center justify-between text-[11px] font-mono text-achromatic-muted">
            <span>Press Enter to search for &ldquo;{value}&rdquo;</span>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onSearchSubmit?.(value);
              }}
              className="text-achromatic-ink hover:underline cursor-pointer"
            >
              View all results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

