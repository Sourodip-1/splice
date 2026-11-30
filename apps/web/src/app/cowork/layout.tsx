import type { ReactNode } from 'react';
import { buildRouteMetadata } from '@/lib/seo';

export const metadata = buildRouteMetadata({
  title: 'CoWork Marketplace — Multi-MCP Bundles & Workflows',
  description:
    'Discover and braid multi-MCP CoWork bundles on Splice by Postpipe. Combine Stripe, GitHub, Resend, Supabase, Linear, and Slack into a single sub-1,500 token Code Mode endpoint.',
  path: '/cowork',
  keywords: [
    'CoWork bundles',
    'MCP Market',
    'MCPmarket',
    'MCP Store',
    'MCP bundles',
    'multi-MCP orchestration',
    'braided MCP server',
  ],
});

export default function CoworkLayout({ children }: { children: ReactNode }) {
  return children;
}

