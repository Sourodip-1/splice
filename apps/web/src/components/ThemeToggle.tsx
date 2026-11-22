'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({
  className = '',
  isScrolled = false,
}: {
  className?: string;
  isScrolled?: boolean;
}) {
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

  const sizeClasses = isScrolled ? 'w-8 h-8' : 'w-9 sm:w-9.5 h-9 sm:h-9.5';
  const iconSizeClasses = isScrolled ? 'h-3.5 w-3.5' : 'h-4 w-4';

  if (!mounted) {
    return (
      <div
        className={`${sizeClasses} ${className} rounded-full border border-achromatic-border bg-achromatic-surface transition-all duration-300 ease-out`}
      />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`${sizeClasses} ${className} rounded-full border border-achromatic-border bg-achromatic-surface hover:border-achromatic-ink text-achromatic-ink transition-all duration-300 ease-out flex items-center justify-center cursor-pointer`}
      title={isDark ? 'Switch to Light (Warm Alabaster)' : 'Switch to Dark (Strictly Achromatic)'}
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <Sun className={`${iconSizeClasses} text-saffron transition-all duration-300 ease-out`} />
      ) : (
        <Moon className={`${iconSizeClasses} text-achromatic-ink transition-all duration-300 ease-out`} />
      )}
    </button>
  );
}
