import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileToSplice, SpliceBundle } from '@postpipe/splice-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../../bundles');

export interface CuratedApiTarget {
  name: string;
  title: string;
  category: 'Billing' | 'DevOps' | 'Communication' | 'Productivity' | 'Database' | 'AI & Utilities';
  logo: string;
  specUrl: string;
}

export const CURATED_APIS: CuratedApiTarget[] = [
  {
    name: 'stripe',
    title: 'Stripe Payments',
    category: 'Billing',
    logo: '💳',
    specUrl: 'https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json',
  },
  {
    name: 'github',
    title: 'GitHub REST API',
    category: 'DevOps',
    logo: '🐙',
    specUrl: 'https://api.apis.guru/v2/specs/github.com/1.1.4/openapi.json',
  },
  {
    name: 'slack',
    title: 'Slack Web API',
    category: 'Communication',
    logo: '💬',
    specUrl: 'https://api.apis.guru/v2/specs/slack.com/1.7.0/openapi.json',
  },
  {
    name: 'twilio',
    title: 'Twilio Programmable Messaging',
    category: 'Communication',
    logo: '📱',
    specUrl: 'https://api.apis.guru/v2/specs/twilio.com/api/1.55.0/openapi.json',
  },
  {
    name: 'httpbin',
    title: 'HTTPBin Testing Engine',
    category: 'AI & Utilities',
    logo: '⚡',
    specUrl: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.json',
  },
];

/**
 * Downloads and compiles an OpenAPI spec into a SpliceBundle
 */
export async function ingestSpec(target: CuratedApiTarget): Promise<SpliceBundle | null> {
  console.log(`[Splice Ingestion] Fetching spec for ${target.title} (${target.name})...`);
  try {
    const res = await fetch(target.specUrl, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    const rawText = await res.text();
    console.log(`[Splice Ingestion] Compiling ${target.name} (${Math.round(rawText.length / 1024)} KB)...`);
    const bundle = compileToSplice(rawText, target.name);
    return bundle;
  } catch (err: any) {
    console.warn(`[Splice Ingestion] Failed to fetch remote spec for ${target.name}: ${err.message}`);
    return null;
  }
}

