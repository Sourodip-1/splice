import type { Metadata } from 'next';

export const SPLICE_APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || 'https://splice.postpipe.in'
).replace(/\/$/, '');

export const SPLICE_CORE_KEYWORDS: string[] = [
  'Splice',
  'Postpipe',
  'Splice by Postpipe',
  'Postpipe Splice',
  'splice-mcp',
  '@splice-mcp/splice',
  'splice.postpipe.in',
  'postpipe.in',
  'MCP',
  'Model Context Protocol',
  'MCPstore',
  'MCP Store',
  'MCPmarket',
  'MCP Market',
  'MCP marketplace',
  'MCP registry',
  'MCP directory',
  'MCP catalog',
  'Model Context Protocol Store',
  'Model Context Protocol Marketplace',
  'MCP server',
  'MCP servers',
  'MCP server store',
  'MCP server directory',
  'Code Mode MCP',
  'Thin MCP',
  'Splice Thin MCP',
  'Splice Runtime',
  'MCP compiler',
  'OpenAPI to MCP',
  'Swagger to MCP',
  'REST API to MCP',
  'token optimization',
  '1500 tokens MCP',
  'context window optimization',
  'AI agent tools',
  'agentic workflows',
  'Cursor MCP',
  'Cursor MCP servers',
  'Claude Desktop MCP',
  'Claude MCP server',
  'Windsurf MCP',
  'Google Antigravity MCP',
  'VS Code MCP',
  'Cline MCP',
  'CoWork bundles',
  'MCP bundles',
  'multi-MCP server',
  'npx @splice-mcp/splice',
  'Stripe MCP',
  'GitHub MCP',
  'Resend MCP',
  'SendGrid MCP',
  'Slack MCP',
  'Supabase MCP',
  'Neon MCP',
  'Linear MCP',
  'Notion MCP',
  'Cloudflare MCP',
  'Playwright MCP',
  'Postgres MCP',
  'PostgreSQL MCP',
  'developer tools MCP',
  'AI coding assistant tools',
  'AI tool store',
  'MCP integration',
];

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildRouteMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SPLICE_APP_URL}${normalizedPath === '/' ? '' : normalizedPath}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...SPLICE_CORE_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: `${title} | Splice by Postpipe`,
      description,
      url: canonicalUrl,
      siteName: 'Splice by Postpipe',
      images: [
        {
          url: '/splice-tab.png',
          width: 271,
          height: 276,
          alt: `${title} — Splice by Postpipe`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${title} | Splice by Postpipe`,
      description,
      images: ['/splice-tab.png'],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

