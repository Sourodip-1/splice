import type { ReactNode } from 'react';
import { buildRouteMetadata } from '@/lib/seo';

export const metadata = buildRouteMetadata({
  title: 'Documentation — CLI, Code Mode Runtime & IDE Setup',
  description:
    'Complete guide to Splice by Postpipe: install @splice-mcp/splice, run CoWork bundles, configure Cursor, Claude Desktop, Windsurf, and Google Antigravity, and manage env variables.',
  path: '/docs',
  keywords: [
    'Splice docs',
    'Splice CLI documentation',
    '@splice-mcp/splice guide',
    'Cursor mcp.json setup',
    'Claude Desktop MCP setup',
    'Code Mode architecture',
  ],
});

export default function DocsLayout({ children }: { children: ReactNode }) {
  return children;
}

