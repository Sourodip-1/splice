import type { ReactNode } from 'react';
import { buildRouteMetadata } from '@/lib/seo';

export const metadata = buildRouteMetadata({
  title: 'Benchmarks — Token Diet Comparison for MCP Servers',
  description:
    "Compare traditional MCP token usage vs Splice's 380-token Code Mode. See how much context window you save with our lean isolates.",
  path: '/docs/benchmarks',
  keywords: [
    'MCP benchmarks',
    'token comparison',
    'context window savings',
    'Code Mode efficiency',
    'MCP token diet',
  ],
});

export default function BenchmarksLayout({ children }: { children: ReactNode }) {
  return children;
}