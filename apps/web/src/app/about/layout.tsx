import type { ReactNode } from 'react';
import { buildRouteMetadata } from '@/lib/seo';

export const metadata = buildRouteMetadata({
  title: 'About Splice by Postpipe',
  description:
    'Learn how Postpipe built Splice to eliminate MCP context window bloat—compressing thousands of API endpoints into 3 Code Mode tools under 1,500 tokens.',
  path: '/about',
  keywords: ['About Splice', 'Postpipe', 'Splice by Postpipe', 'Postpipe Splice', 'Code Mode MCP'],
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}

