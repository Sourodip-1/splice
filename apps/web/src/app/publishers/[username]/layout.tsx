import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { getUserProfile } from '@splice-mcp/store';
import { buildRouteMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const decoded = decodeURIComponent(username);

  try {
    const profile = await getUserProfile(decoded);
    const displayName = profile?.name || decoded;
    return buildRouteMetadata({
      title: `${displayName} (@${decoded}) — MCP Publisher`,
      description:
        profile?.bio ||
        `Explore Model Context Protocol (MCP) servers and CoWork bundles published by ${displayName} on Splice by Postpipe.`,
      path: `/publishers/${decoded}`,
      keywords: [displayName, decoded, 'MCP publisher', 'CoWork bundles', 'Splice contributor'],
    });
  } catch {
    return buildRouteMetadata({
      title: `@${decoded} — MCP Publisher`,
      description: `Explore MCP servers and CoWork bundles published by @${decoded} on Splice by Postpipe.`,
      path: `/publishers/${decoded}`,
      keywords: [decoded, 'MCP publisher'],
    });
  }
}

export default function PublisherLayout({ children }: { children: ReactNode }) {
  return children;
}

