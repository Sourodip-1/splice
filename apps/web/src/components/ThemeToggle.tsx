'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ className = 'w-9 h-9' }: { className?: string }) {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('splice-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);

    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('splice-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('splice-theme', 'light');
    }
  };

  if (!mounted) {
    return (
      <div className={`${className} rounded-full border border-achromatic-border bg-achromatic-surface`} />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`${className} rounded-full border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink transition flex items-center justify-center cursor-pointer`}
      title={isDark ? 'Switch to Light (Warm Alabaster)' : 'Switch to Dark (Strictly Achromatic)'}
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-saffron" />
      ) : (
        <Moon className="h-4 w-4 text-achromatic-ink" />
      )}
    </button>
  );
}
