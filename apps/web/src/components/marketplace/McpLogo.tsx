'use client';

import React, { useState } from 'react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

interface McpLogoProps {
  logoUrl?: string | null;
  slug?: string | null;
  name?: string | null;
  className?: string;
  iconClassName?: string;
  alt?: string;
  fallback?: React.ReactNode;
}

/**
 * Renders a publisher supplied logo URL and falls back to the built-in brand
 * icon when the URL is missing, invalid or fails to load. The image is loaded
 * directly by the browser — Splice never proxies or stores remote images.
 */
export function McpLogo({
  logoUrl,
  slug,
  name,
  className = 'w-5 h-5',
  iconClassName,
  alt,
  fallback,
}: McpLogoProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const fallbackKey = slug || name || 'mcp';

  if (!isHttpUrl(logoUrl) || hasFailed) {
    return <>{fallback ?? getMcpIcon(fallbackKey, iconClassName || className)}</>;
  }

  return (
    <img
      src={logoUrl.trim()}
      alt={alt || `${name || fallbackKey} logo`}
      loading="lazy"
      onError={() => setHasFailed(true)}
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
}
