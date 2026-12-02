import fs from 'node:fs/promises';
import path from 'node:path';
import { SpliceRuntime, type SpliceBundle } from '@splice-mcp/core';
import {
  getSpliceBundle,
  getMarketplaceBundleByIdOrSlug,
  getMarketplaceMcpByIdOrSlug,
} from '@splice-mcp/store';

export interface MarketplaceToolEntry {
  id: string;
  service: string;
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
}

export interface ResolvedMarketplaceArtifact {
  kind: 'bundle' | 'mcp';
  slug: string;
  title: string;
  description: string;
  mcps: string[];
  tools: MarketplaceToolEntry[];
  requiredEnv: string[];
}

/**
 * Load .env and .env.local from cwd without overwriting existing process.env vars.
 */
export async function loadLocalDotEnv(cwd = process.cwd()): Promise<void> {
  for (const filename of ['.env', '.env.local']) {
    try {
      const content = await fs.readFile(path.join(cwd, filename), 'utf-8');
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (key && process.env[key] === undefined) {
          process.env[key] = val;
        }
      }
    } catch {
      // Ignore missing .env files
    }
  }
}

const KNOWN_SERVICE_AUTH_ENV: Record<string, string[]> = {
  stripe: ['STRIPE_SECRET_KEY'],
  github: ['GITHUB_TOKEN'],
  slack: ['SLACK_BOT_TOKEN'],
  linear: ['LINEAR_API_KEY'],
  notion: ['NOTION_API_KEY'],
  twilio: ['TWILIO_ACCOUNT_SID', 'TWILIO_AUTH_TOKEN'],
  resend: ['RESEND_API_KEY'],
  openai: ['OPENAI_API_KEY'],
  anthropic: ['ANTHROPIC_API_KEY'],
  sentry: ['SENTRY_AUTH_TOKEN'],
  supabase: ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'],
  neon: ['NEON_API_KEY'],
  postgres: ['DATABASE_URL'],
  postgresql: ['DATABASE_URL'],
  cloudflare: ['CLOUDFLARE_API_TOKEN'],
  digitalocean: ['DIGITALOCEAN_TOKEN'],
  vercel: ['VERCEL_TOKEN'],
  netlify: ['NETLIFY_AUTH_TOKEN'],
  zoom: ['ZOOM_OAUTH_TOKEN'],
  asana: ['ASANA_ACCESS_TOKEN'],
  postman: ['POSTMAN_API_KEY'],
  gitlab: ['GITLAB_TOKEN'],
  bitbucket: ['BITBUCKET_TOKEN'],
  atlassian: ['ATLASSIAN_API_TOKEN'],
  jira: ['JIRA_API_TOKEN'],
  sendgrid: ['SENDGRID_API_KEY'],
  spotify: ['SPOTIFY_ACCESS_TOKEN'],
  'brave-search': ['BRAVE_API_KEY'],
  brave: ['BRAVE_API_KEY'],
};

function inferRequiredEnv(slug: string, explicitEnv?: string[]): string[] {
  if (Array.isArray(explicitEnv) && explicitEnv.length > 0) {
    return explicitEnv;
  }
  const clean = slug.toLowerCase().replace(/^[@/]/, '');
  if (KNOWN_SERVICE_AUTH_ENV[clean]) {
    return KNOWN_SERVICE_AUTH_ENV[clean];
  }
  for (const [key, vars] of Object.entries(KNOWN_SERVICE_AUTH_ENV)) {
    if (clean === key || clean.startsWith(`${key}-`) || clean.endsWith(`-${key}`)) {
      return vars;
    }
  }
  return [];
}

function normalizeMcpToArtifact(mcp: any): ResolvedMarketplaceArtifact {
  const manifest = mcp.manifest || {};
  const rawTools: any[] = Array.isArray(manifest.tools)
    ? manifest.tools
    : Array.isArray(manifest.capabilities?.tools)
      ? manifest.capabilities.tools
      : [];

  const serviceName = mcp.slug || mcp.name || 'mcp';
  const tools: MarketplaceToolEntry[] = rawTools.map((t: any, idx: number) => ({
    id: `${serviceName}.${t.name || `tool_${idx}`}`,
    service: serviceName,
    name: t.name || `tool_${idx}`,
    description: t.description || `Invoke ${t.name || 'tool'} on ${mcp.name || serviceName}`,
    inputSchema: t.inputSchema || { type: 'object', properties: {} },
  }));

  const explicitEnv: string[] = Array.isArray(manifest.auth?.requiredEnv)
    ? manifest.auth.requiredEnv
    : Array.isArray(manifest.requiredEnv)
      ? manifest.requiredEnv
      : [];

  return {
    kind: 'mcp',
    slug: serviceName,
    title: mcp.name || serviceName,
    description: mcp.shortDescription || mcp.short_description || mcp.description || '',
    mcps: [serviceName],
    tools,
    requiredEnv: inferRequiredEnv(serviceName, explicitEnv),
  };
}

function normalizeBundleToArtifact(bundle: any, componentMcps: any[] = []): ResolvedMarketplaceArtifact {
  const mcps: string[] = Array.isArray(bundle.mcps) ? bundle.mcps : [];
  const rawTools: any[] = Array.isArray(bundle.tools) ? bundle.tools : [];
  const tools: MarketplaceToolEntry[] = [];

  for (let i = 0; i < rawTools.length; i++) {
    const t = rawTools[i];

    // Tools may be stored as plain "mcp.tool_name" strings or as objects.
    if (typeof t === 'string') {
      const raw = t.trim();
      if (!raw) continue;
      const dotIndex = raw.indexOf('.');
      const svc = dotIndex > 0 ? raw.slice(0, dotIndex) : mcps[0] || bundle.slug || 'bundle';
      const name = dotIndex > 0 ? raw.slice(dotIndex + 1) : raw;
      tools.push({
        id: raw,
        service: svc,
        name,
        description: `Execute ${name}`,
        inputSchema: { type: 'object', properties: {} },
      });
      continue;
    }

    if (!t || typeof t !== 'object') continue;
    const svc = t.mcp || mcps[0] || bundle.slug || 'bundle';
    const name = t.name || `tool_${i}`;
    tools.push({
      id: name.includes('.') ? name : `${svc}.${name}`,
      service: svc,
      name,
      description: t.description || `Execute ${name}`,
      inputSchema: t.inputSchema || { type: 'object', properties: {} },
    });
  }

  for (const cm of componentMcps) {
    const norm = normalizeMcpToArtifact(cm);
    for (const t of norm.tools) {
      if (!tools.some((existing) => existing.id === t.id)) {
        tools.push(t);
      }
    }
  }

  const requiredEnvSet = new Set<string>(
    Array.isArray(bundle.requiredEnv)
      ? bundle.requiredEnv
      : Array.isArray(bundle.required_env)
        ? bundle.required_env
        : []
  );
  for (const cm of componentMcps) {
    const cmSlug = cm?.slug || cm?.name || '';
    const explicit: string[] = cm?.manifest?.auth?.requiredEnv || [];
    const inferred = explicit.length > 0 ? explicit : inferRequiredEnv(cmSlug);
    for (const e of inferred) requiredEnvSet.add(e);
  }
  for (const mSlug of mcps) {
    for (const e of inferRequiredEnv(mSlug)) requiredEnvSet.add(e);
  }

  return {
    kind: 'bundle',
    slug: bundle.slug || bundle.id,
    title: bundle.title || bundle.slug || bundle.id,
    description: bundle.shortDescription || bundle.short_description || bundle.description || '',
    mcps,
    tools,
    requiredEnv: Array.from(requiredEnvSet),
  };
}

/**
 * Resolve a Marketplace Bundle, Marketplace MCP, or pre-compiled SpliceBundle
 * via the Splice API (with direct store fallback if DATABASE_URL is available).
 */
export async function resolveMarketplaceTarget(
  target: string,
  apiUrl = process.env.SPLICE_API_URL || 'https://splice.postpipe.in'
): Promise<ResolvedMarketplaceArtifact | null> {
  const cleanTarget = target.trim();

  // 1. Try Marketplace Bundle API
  try {
    const res = await fetch(`${apiUrl}/api/marketplace/bundles/${encodeURIComponent(cleanTarget)}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.bundle) {
        return normalizeBundleToArtifact(data.bundle, data.componentMcps || []);
      }
    }
  } catch {
    // Continue to next resolver
  }

  // 2. Try Marketplace MCP API (enrich with compiled SpliceBundle endpoints if fuller)
  try {
    const res = await fetch(`${apiUrl}/api/marketplace/mcps/${encodeURIComponent(cleanTarget)}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.mcp) {
        const artifact = normalizeMcpToArtifact(data.mcp);
        const compiled = await getSpliceBundle(cleanTarget);
        if (compiled && compiled.endpoints.length > artifact.tools.length) {
          artifact.title = compiled.title || artifact.title;
          artifact.tools = compiled.endpoints.map((ep) => ({
            id: `${compiled.name}.${ep.id}`,
            service: compiled.name,
            name: ep.id,
            description: ep.summary || `${ep.method.toUpperCase()} ${ep.path}`,
            inputSchema: { type: 'object', properties: {} },
          }));
        }
        return artifact;
      }
    }
  } catch {
    // Continue to next resolver
  }

  // 3. Try Legacy CoWork Bundle API
  try {
    const res = await fetch(`${apiUrl}/api/cowork/bundles/${encodeURIComponent(cleanTarget)}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.bundle) {
        return normalizeBundleToArtifact(data.bundle);
      }
    }
  } catch {
    // Continue to direct store fallback
  }

  // 4. Direct @splice-mcp/store DB fallback (when DATABASE_URL is set locally)
  if (process.env.DATABASE_URL) {
    try {
      const dbBundle = await getMarketplaceBundleByIdOrSlug(cleanTarget);
      if (dbBundle) {
        const compMcps: any[] = [];
        for (const slug of dbBundle.mcps || []) {
          const m = await getMarketplaceMcpByIdOrSlug(slug);
          if (m) compMcps.push(m);
        }
        return normalizeBundleToArtifact(dbBundle, compMcps);
      }

      const dbMcp = await getMarketplaceMcpByIdOrSlug(cleanTarget);
      if (dbMcp) {
        const artifact = normalizeMcpToArtifact(dbMcp);
        const compiled = await getSpliceBundle(cleanTarget);
        if (compiled && compiled.endpoints.length > artifact.tools.length) {
          artifact.title = compiled.title || artifact.title;
          artifact.tools = compiled.endpoints.map((ep) => ({
            id: `${compiled.name}.${ep.id}`,
            service: compiled.name,
            name: ep.id,
            description: ep.summary || `${ep.method.toUpperCase()} ${ep.path}`,
            inputSchema: { type: 'object', properties: {} },
          }));
        }
        return artifact;
      }
    } catch {
      // Ignore DB fallback errors
    }
  }

  // 5. Built-in pre-compiled OpenAPI SpliceBundle fallback
  const localBundle = await getSpliceBundle(cleanTarget);
  if (localBundle) {
    return {
      kind: 'mcp',
      slug: localBundle.name,
      title: localBundle.title || localBundle.name,
      description: localBundle.description || '',
      mcps: [localBundle.name],
      tools: localBundle.endpoints.map((ep) => ({
        id: `${localBundle.name}.${ep.id}`,
        service: localBundle.name,
        name: ep.id,
        description: ep.summary || `${ep.method.toUpperCase()} ${ep.path}`,
        inputSchema: { type: 'object', properties: {} },
      })),
      requiredEnv: inferRequiredEnv(localBundle.name),
    };
  }

  return null;
}

/**
 * Inspect required environment variables against process.env and log diagnostics to stderr.
 */
export function checkRequiredEnv(requiredEnv: string[]): { present: string[]; missing: string[] } {
  const present: string[] = [];
  const missing: string[] = [];
  for (const key of requiredEnv) {
    const val = readEnvValue(key);
    if (val) present.push(key);
    else missing.push(key);
  }
  return { present, missing };
}

/**
 * Read an env var from process.env, ignoring unset IDE placeholders like "${RESEND_API_KEY}"
 * while tolerating accidentally brace-wrapped tokens like "${re_123...}".
 */
export function readEnvValue(key: string): string | undefined {
  const raw = process.env[key]?.trim();
  if (!raw) return undefined;
  const wrapped = raw.match(/^\$\{([^}]+)\}$/);
  if (wrapped) {
    const inner = wrapped[1].trim();
    if (!inner || inner === key || /^[A-Z0-9_]+$/.test(inner)) {
      return undefined;
    }
    return inner;
  }
  return raw;
}

/**
 * Resolve the primary API key / token from process.env for a list of env var names.
 */
export function resolvePrimaryApiKey(requiredEnv: string[]): string | undefined {
  for (const key of requiredEnv) {
    const val = readEnvValue(key);
    if (val) return val;
  }
  return undefined;
}

/**
 * Resolve a pre-compiled SpliceBundle from a slug or service name (e.g. "resend" or "sendgrid-smtp-mcp").
 */
export async function resolveCompiledBundle(slugOrService: string): Promise<SpliceBundle | null> {
  const direct = await getSpliceBundle(slugOrService);
  if (direct) return direct;

  const clean = slugOrService.toLowerCase().replace(/^[@/]/, '');
  const parts = clean.split(/[-_/]+/).filter(Boolean);
  for (const part of parts) {
    if (part === 'mcp' || part === 'official' || part === 'server' || part === 'api') continue;
    const match = await getSpliceBundle(part);
    if (match) return match;
  }
  return null;
}

/**
 * Build a 3-tool Code Mode JSON-RPC handler for any resolved Marketplace MCP or Bundle.
 */
export function createMarketplaceCodeModeHandler(artifact: ResolvedMarketplaceArtifact) {
  const servicesLabel = artifact.mcps.join(', ') || artifact.slug;

  const codeModeTools = [
    {
      name: 'search',
      description: `Search tools in ${artifact.title} [${servicesLabel}]. Pass a JS filter predicate (e.g. "e => e.name.includes('list') || e.service === '${artifact.mcps[0] || artifact.slug}'").`,
      inputSchema: {
        type: 'object',
        properties: {
          predicate: {
            type: 'string',
            description: 'JavaScript predicate taking ({ id, service, name, description }) and returning boolean.',
          },
        },
        required: ['predicate'],
      },
    },
    {
      name: 'describe',
      description: `Get full TypeScript signature and JSON input schema for a tool in ${artifact.title}.`,
      inputSchema: {
        type: 'object',
        properties: {
          toolId: {
            type: 'string',
            description: 'Exact tool id or name returned by search().',
          },
        },
        required: ['toolId'],
      },
    },
    {
      name: 'execute',
      description: `Execute a tool or Code Mode snippet against ${artifact.title} with local env credentials (${artifact.requiredEnv.join(', ') || 'none required'}).`,
      inputSchema: {
        type: 'object',
        properties: {
          toolId: {
            type: 'string',
            description: 'Target tool id to invoke (for structured single-tool execution).',
          },
          args: {
            type: 'object',
            description: 'JSON arguments matching the tool inputSchema.',
          },
          code: {
            type: 'string',
            description: 'Optional JavaScript Code Mode snippet using client.<operationId>(args) or fetch(url, init).',
          },
        },
      },
    },
  ];

  const handleRpc = async (rpc: any) => {
    if (rpc.method === 'initialize') {
      return {
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: `splice-${artifact.slug}`, version: '0.1.4' },
        },
      };
    }

    if (rpc.method === 'tools/list') {
      return { result: { tools: codeModeTools } };
    }

    if (rpc.method === 'tools/call') {
      const { name, arguments: args } = rpc.params || {};

      if (name === 'search') {
        const predicateStr = args?.predicate || '() => true';
        try {
          const fn = new Function('e', `return (${predicateStr})(e);`);
          const matches = artifact.tools.filter((t) => {
            try {
              return Boolean(fn(t));
            } catch {
              return false;
            }
          });
          return {
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(
                    matches.slice(0, 20).map((t) => ({
                      id: t.id,
                      service: t.service,
                      name: t.name,
                      description: t.description,
                    })),
                    null,
                    2
                  ),
                },
              ],
            },
          };
        } catch (err: any) {
          return {
            result: {
              content: [{ type: 'text', text: `Search error: ${err.message}` }],
              isError: true,
            },
          };
        }
      }

      if (name === 'describe') {
        const targetId = String(args?.toolId || '').trim();
        const found = artifact.tools.find(
          (t) => t.id === targetId || t.name === targetId || t.id.endsWith(`.${targetId}`)
        );
        if (!found) {
          return {
            result: {
              content: [{ type: 'text', text: `Tool '${targetId}' not found in ${artifact.title}.` }],
              isError: true,
            },
          };
        }
        return {
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    id: found.id,
                    service: found.service,
                    description: found.description,
                    inputSchema: found.inputSchema || { type: 'object', properties: {} },
                    requiredEnv: artifact.requiredEnv,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        };
      }

      if (name === 'execute') {
        const targetId = String(args?.toolId || '').trim();
        const codeSnippet = typeof args?.code === 'string' ? args.code.trim() : '';

        if (!targetId && !codeSnippet) {
          return {
            result: {
              content: [{ type: 'text', text: 'Provide either toolId or code to execute.' }],
              isError: true,
            },
          };
        }

        const found = targetId
          ? artifact.tools.find(
              (t) => t.id === targetId || t.name === targetId || t.id.endsWith(`.${targetId}`)
            )
          : undefined;

        if (targetId && !found) {
          return {
            result: {
              content: [{ type: 'text', text: `Tool '${targetId}' not found in ${artifact.title}.` }],
              isError: true,
            },
          };
        }

        const serviceCandidate = found?.service || artifact.mcps[0] || artifact.slug;
        const serviceEnv = inferRequiredEnv(serviceCandidate);
        const envToCheck = serviceEnv.length > 0 ? serviceEnv : artifact.requiredEnv;
        const { missing } = checkRequiredEnv(envToCheck);
        if (missing.length > 0) {
          return {
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(
                    {
                      ok: false,
                      error: `Missing required environment variables: ${missing.join(', ')}`,
                      hint: 'Set these variables in your .env file or IDE mcp.json env block (raw value, without ${...} braces).',
                    },
                    null,
                    2
                  ),
                },
              ],
              isError: true,
            },
          };
        }

        // Execute live via SpliceRuntime when a compiled OpenAPI bundle exists for this service or artifact
        const compiled =
          (await resolveCompiledBundle(serviceCandidate)) ||
          (await resolveCompiledBundle(artifact.slug));

        if (compiled) {
          const runtime = new SpliceRuntime(compiled);
          const apiKey = resolvePrimaryApiKey(
            envToCheck.length > 0 ? envToCheck : inferRequiredEnv(compiled.name)
          );
          const execCode = codeSnippet
            ? codeSnippet
            : `return await client[${JSON.stringify(found!.name)}](${JSON.stringify(args?.args || {})});`;

          const res = await runtime.execute(execCode, {
            apiKey,
            baseUrlOverride: process.env.SPLICE_BASE_URL,
            timeoutMs: 25000,
          });
          return { result: res };
        }

        return {
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    ok: false,
                    artifact: artifact.slug,
                    tool: found?.id || null,
                    error: `No compiled HTTP runtime bundle found for '${serviceCandidate}'.`,
                    hint: `If '${serviceCandidate}' is a standalone upstream MCP process, run it with 'splice wrap <command>' to execute live tool calls.`,
                  },
                  null,
                  2
                ),
              },
            ],
            isError: true,
          },
        };
      }
    }

    return { error: { code: -32601, message: `Method '${rpc.method}' not found` } };
  };

  return { codeModeTools, handleRpc };
}

