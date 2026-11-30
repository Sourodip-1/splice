import type { ReactNode } from 'react';
import { buildRouteMetadata } from '@/lib/seo';

export const metadata = buildRouteMetadata({
  title: 'MCP Playground — Test Code Mode & Token Savings Live',
  description:
    'Compare bloated legacy MCP tool schemas against Splice Code Mode in real time. Compile OpenAPI specs into 3 sandboxed tools under 1,500 tokens.',
  path: '/playground',
  keywords: [
    'MCP playground',
    'Code Mode playground',
    'OpenAPI to MCP tester',
    'MCP token calculator',
    'Splice sandbox',
  ],
});

export default function PlaygroundLayout({ children }: { children: ReactNode }) {
  return children;
}

