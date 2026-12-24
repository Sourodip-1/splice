import fs from 'node:fs/promises';
import path from 'node:path';
import { McpProcessClient, SpliceRuntime, type SpliceBundle } from '@splice-mcp/core';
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

export interface UpstreamServerSpec {
  slug: string;
  transport?: string;
  command?: string;
  args?: string[];
  url?: string;
  requiredEnv: string[];
}

export interface ResolvedMarketplaceArtifact {
  kind: 'bundle' | 'mcp';
  slug: string;
  title: string;
  description: string;
  mcps: string[];
  tools: MarketplaceToolEntry[];
  requiredEnv: string[];
  upstreams: Record<string, UpstreamServerSpec>;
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

function extractUpstreamSpec(mcp: any): UpstreamServerSpec {
  const manifest = mcp?.manifest || {};
  const slug = String(mcp?.slug || mcp?.name || 'mcp').trim();
  const explicitEnv: string[] = Array.isArray(manifest.auth?.requiredEnv)
    ? manifest.auth.requiredEnv
    : Array.isArray(manifest.requiredEnv)
      ? manifest.requiredEnv
      : [];
  const command = typeof manifest.command === 'string' && manifest.command.trim() ? manifest.command.trim() : undefined;
  const args = Array.isArray(manifest.args)
    ? manifest.args.filter((a: unknown): a is string => typeof a === 'string')
    : undefined;
  const url =
    typeof manifest.url === 'string' && /^https?:\/\//i.test(manifest.url.trim())
      ? manifest.url.trim()
      : undefined;
  const transport = typeof manifest.transport === 'string' ? manifest.transport.trim() : undefined;

  return {
    slug,
    transport,
    command,
    args,
    url,
    requiredEnv: inferRequiredEnv(slug, explicitEnv),
  };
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

  const upstream = extractUpstreamSpec(mcp);

  return {
    kind: 'mcp',
    slug: serviceName,
    title: mcp.name || serviceName,
    description: mcp.shortDescription || mcp.short_description || mcp.description || '',
    mcps: [serviceName],
    tools,
    requiredEnv: upstream.requiredEnv,
    upstreams: {
      [serviceName]: upstream,
    },
  };
}

function normalizeBundleToArtifact(bundle: any, componentMcps: any[] = []): ResolvedMarketplaceArtifact {
  const mcps: string[] = Array.isArray(bundle.mcps) ? bundle.mcps : [];
  const rawTools: any[] = Array.isArray(bundle.tools) ? bundle.tools : [];
  const tools: MarketplaceToolEntry[] = [];
  const upstreams: Record<string, UpstreamServerSpec> = {};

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
    const upstream = extractUpstreamSpec(cm);
    upstreams[upstream.slug] = upstream;

    const norm = normalizeMcpToArtifact(cm);
    for (const t of norm.tools) {
      const existing = tools.find((item) => item.id === t.id);
      if (!existing) {
        tools.push(t);
      } else if (
        (!existing.inputSchema ||
          Object.keys((existing.inputSchema as any)?.properties || {}).length === 0) &&
        t.inputSchema
      ) {
        existing.inputSchema = t.inputSchema;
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
    const explicit: string[] = cm?.manifest?.auth?.requiredEnv || cm?.manifest?.requiredEnv || [];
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
    upstreams,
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
        let componentMcps: any[] = Array.isArray(data.componentMcps) ? data.componentMcps : [];
        const bundleMcps: string[] = Array.isArray(data.bundle.mcps) ? data.bundle.mcps : [];
        if (componentMcps.length === 0 && bundleMcps.length > 0) {
          const fetched = await Promise.all(
            bundleMcps.map(async (slug) => {
              try {
                const mcpRes = await fetch(`${apiUrl}/api/marketplace/mcps/${encodeURIComponent(slug)}`, {
                  signal: AbortSignal.timeout(4000),
                });
                if (!mcpRes.ok) return null;
                const mcpData = await mcpRes.json();
                return mcpData?.mcp || null;
              } catch {
                return null;
              }
            })
          );
          componentMcps = fetched.filter(Boolean);
        }
        return normalizeBundleToArtifact(data.bundle, componentMcps);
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
      upstreams: {},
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

function parseJsonRpcResponse(text: string): any {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Empty response from upstream MCP server.');
  }
  if (trimmed.startsWith('{')) {
    return JSON.parse(trimmed);
  }
  // Parse Server-Sent Events (text/event-stream) payloads from Streamable HTTP MCP servers.
  const dataLines = trimmed
    .split(/\r?\n/)
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trim())
    .filter((line) => line && line !== '[DONE]');
  for (let i = dataLines.length - 1; i >= 0; i--) {
    try {
      const parsed = JSON.parse(dataLines[i]);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    } catch {
      // keep scanning earlier SSE events
    }
  }
  throw new Error(`Unable to parse upstream MCP response: ${trimmed.slice(0, 200)}`);
}

class HttpMcpSession {
  private sessionId?: string;
  private initialized = false;
  private nextId = 1;

  constructor(private url: string) {}

  private async send(method: string, params: Record<string, unknown>, isNotification = false): Promise<any> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    };
    if (this.sessionId) {
      headers['mcp-session-id'] = this.sessionId;
    }

    const body: Record<string, unknown> = {
      jsonrpc: '2.0',
      method,
      params,
    };
    if (!isNotification) {
      body.id = this.nextId++;
    }

    const res = await fetch(this.url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25000),
    });

    const returnedSession = res.headers.get('mcp-session-id');
    if (returnedSession) {
      this.sessionId = returnedSession;
    }

    if (isNotification && (res.status === 202 || res.status === 204 || res.ok)) {
      return undefined;
    }

    const rawText = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} from ${this.url}: ${rawText.slice(0, 300)}`);
    }

    const rpc = parseJsonRpcResponse(rawText);
    if (rpc.error) {
      throw new Error(rpc.error.message || `MCP RPC error ${rpc.error.code}`);
    }
    return rpc.result;
  }

  public async ensureInitialized(): Promise<void> {
    if (this.initialized) return;
    await this.send('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'splice-code-mode-wrapper', version: '0.1.5' },
    });
    try {
      await this.send('notifications/initialized', {}, true);
    } catch {
      // Some stateless HTTP MCP servers omit notification handling.
    }
    this.initialized = true;
  }

  public async callTool(toolName: string, args: Record<string, unknown> = {}): Promise<any> {
    await this.ensureInitialized();
    return this.send('tools/call', {
      name: toolName,
      arguments: args,
    });
  }
}

function formatMcpToolResult(res: any): { content: Array<{ type: 'text'; text: string }>; isError?: boolean } {
  if (res && Array.isArray(res.content)) {
    return {
      content: res.content.map((item: any) =>
        item && item.type === 'text' && typeof item.text === 'string'
          ? { type: 'text' as const, text: item.text }
          : { type: 'text' as const, text: JSON.stringify(item, null, 2) }
      ),
      ...(res.isError ? { isError: true } : {}),
    };
  }
  return {
    content: [
      {
        type: 'text',
        text: typeof res === 'string' ? res : JSON.stringify(res, null, 2),
      },
    ],
  };
}

function extractMcpToolValue(res: any): any {
  if (res && Array.isArray(res.content)) {
    const textParts = res.content.map((c: any) => c.text || JSON.stringify(c)).join('\n');
    if (res.isError) {
      throw new Error(textParts || 'Upstream MCP tool returned an error.');
    }
    try {
      return JSON.parse(textParts);
    } catch {
      return textParts;
    }
  }
  return res;
}

/**
 * Build a 3-tool Code Mode JSON-RPC handler for any resolved Marketplace MCP or Bundle.
 */
export function createMarketplaceCodeModeHandler(artifact: ResolvedMarketplaceArtifact) {
  const servicesLabel = artifact.mcps.join(', ') || artifact.slug;
  const httpSessions = new Map<string, HttpMcpSession>();
  const stdioClients = new Map<string, McpProcessClient>();

  const getUpstreamForService = (serviceSlug: string): UpstreamServerSpec | undefined => {
    return artifact.upstreams?.[serviceSlug];
  };

  const getEnvForService = (serviceSlug: string): string[] => {
    const upstream = getUpstreamForService(serviceSlug);
    if (upstream && upstream.requiredEnv.length > 0) return upstream.requiredEnv;
    return inferRequiredEnv(serviceSlug);
  };

  const invokeUpstreamTool = async (
    serviceSlug: string,
    toolName: string,
    toolArgs: Record<string, unknown> = {}
  ): Promise<any> => {
    const upstream = getUpstreamForService(serviceSlug);
    if (!upstream || (!upstream.url && !upstream.command)) {
      return { handled: false };
    }

    const serviceEnv = getEnvForService(serviceSlug);
    const { missing } = checkRequiredEnv(serviceEnv);
    if (missing.length > 0) {
      console.error(
        `⚠️  [${serviceSlug}] Missing env vars: ${missing.join(', ')} — attempting upstream call anyway.`
      );
    }

    const errors: string[] = [];

    if (upstream.url && /^https?:\/\//i.test(upstream.url)) {
      try {
        let session = httpSessions.get(serviceSlug);
        if (!session) {
          session = new HttpMcpSession(upstream.url);
          httpSessions.set(serviceSlug, session);
        }
        const result = await session.callTool(toolName, toolArgs);
        return { handled: true, result };
      } catch (err: any) {
        errors.push(`HTTP (${upstream.url}): ${err?.message || String(err)}`);
      }
    }

    if (upstream.command) {
      try {
        let client = stdioClients.get(serviceSlug);
        if (!client) {
          const childEnv: Record<string, string> = {};
          for (const [k, v] of Object.entries(process.env)) {
            if (typeof v === 'string') childEnv[k] = v;
          }
          client = new McpProcessClient(upstream.command, upstream.args || [], childEnv);
          await client.start();
          await client.initialize();
          stdioClients.set(serviceSlug, client);
        }
        const result = await client.request('tools/call', {
          name: toolName,
          arguments: toolArgs,
        });
        return { handled: true, result };
      } catch (err: any) {
        errors.push(`stdio (${upstream.command} ${(upstream.args || []).join(' ')}): ${err?.message || String(err)}`);
      }
    }

    const missingHint =
      missing.length > 0
        ? ` Missing env vars that may be required: ${missing.join(', ')}. Set them in .env or IDE mcp.json.`
        : '';
    throw new Error(`Upstream MCP '${serviceSlug}' failed for tool '${toolName}'. ${errors.join(' | ')}${missingHint}`);
  };

  const invokeCompiledTool = async (
    serviceSlug: string,
    toolName: string,
    toolArgs: Record<string, unknown> = {}
  ): Promise<any> => {
    const compiled =
      (await resolveCompiledBundle(serviceSlug)) ||
      (artifact.kind === 'mcp' ? await resolveCompiledBundle(artifact.slug) : null);
    if (!compiled) return { handled: false };

    const serviceEnv = getEnvForService(serviceSlug);
    const envToCheck = serviceEnv.length > 0 ? serviceEnv : inferRequiredEnv(compiled.name);
    const { missing } = checkRequiredEnv(envToCheck);
    if (missing.length > 0) {
      return {
        handled: true,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  ok: false,
                  error: `Missing required environment variables for '${serviceSlug}': ${missing.join(', ')}`,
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

    const runtime = new SpliceRuntime(compiled);
    const apiKey = resolvePrimaryApiKey(envToCheck);
    const execCode = `return await client[${JSON.stringify(toolName)}](${JSON.stringify(toolArgs)});`;
    const result = await runtime.execute(execCode, {
      apiKey,
      baseUrlOverride: process.env.SPLICE_BASE_URL,
      timeoutMs: 25000,
    });
    return { handled: true, result };
  };

  const close = () => {
    for (const client of stdioClients.values()) {
      try {
        client.stop();
      } catch {
        // ignore cleanup failures
      }
    }
    stdioClients.clear();
    httpSessions.clear();
  };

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
            description: 'Optional JavaScript Code Mode snippet using client.<operationId>(args), client["service"].<tool>(args), or fetch(url, init).',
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
          serverInfo: { name: `splice-${artifact.slug}`, version: '0.1.5' },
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
                    requiredEnv: getEnvForService(found.service),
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

        // Code Mode snippet execution across all services in the bundle/MCP
        if (codeSnippet && !targetId) {
          const callToolByRef = async (serviceSlug: string, toolName: string, callArgs: Record<string, unknown> = {}) => {
            const upstream = await invokeUpstreamTool(serviceSlug, toolName, callArgs);
            if (upstream.handled) {
              return extractMcpToolValue(upstream.result);
            }
            const compiled = await invokeCompiledTool(serviceSlug, toolName, callArgs);
            if (compiled.handled) {
              return extractMcpToolValue(compiled.result);
            }
            throw new Error(`No live upstream MCP or compiled HTTP runtime found for '${serviceSlug}'.`);
          };

          const serviceProxies: Record<string, any> = {};
          const flatTools: Record<string, (a?: any) => Promise<any>> = {};

          for (const svc of artifact.mcps) {
            serviceProxies[svc] = new Proxy(
              {},
              {
                get(_t, prop: string) {
                  return (callArgs: Record<string, unknown> = {}) => callToolByRef(svc, String(prop), callArgs);
                },
              }
            );
          }

          for (const tool of artifact.tools) {
            const fn = (callArgs: Record<string, unknown> = {}) => callToolByRef(tool.service, tool.name, callArgs);
            flatTools[tool.id] = fn;
            if (!flatTools[tool.name]) {
              flatTools[tool.name] = fn;
            }
          }

          const clientProxy = new Proxy(flatTools, {
            get(target, prop: string) {
              const key = String(prop);
              if (key in serviceProxies) return serviceProxies[key];
              if (key in target) return target[key];
              const match = artifact.tools.find(
                (t) =>
                  t.id === key ||
                  t.name === key ||
                  t.id.endsWith(`.${key}`) ||
                  t.name.toLowerCase().replace(/[^a-z0-9]/g, '') === key.toLowerCase().replace(/[^a-z0-9]/g, '')
              );
              if (match) {
                return (callArgs: Record<string, unknown> = {}) => callToolByRef(match.service, match.name, callArgs);
              }
              return () => Promise.reject(new Error(`Tool or service '${key}' not found in ${artifact.title}.`));
            },
          });

          try {
            let preparedCode = codeSnippet;
            const fenceMatch = preparedCode.match(/```(?:javascript|js|ts)?\s*([\s\S]*?)```/);
            if (fenceMatch) {
              preparedCode = fenceMatch[1].trim();
            }
            const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
            const runner = new AsyncFunction('client', 'fetch', `
              "use strict";
              ${preparedCode}
            `);
            const execResult = await Promise.race([
              runner(clientProxy, fetch),
              new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Code Mode execution timed out after 30000ms')), 30000)
              ),
            ]);
            return {
              result: {
                content: [
                  {
                    type: 'text',
                    text: typeof execResult === 'object' ? JSON.stringify(execResult, null, 2) : String(execResult),
                  },
                ],
              },
            };
          } catch (err: any) {
            return {
              result: {
                content: [{ type: 'text', text: `Execution Error: ${err?.message || String(err)}` }],
                isError: true,
              },
            };
          }
        }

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

        const serviceCandidate = found.service || artifact.mcps[0] || artifact.slug;

        // 1. Prefer live upstream MCP server (HTTP / Streamable HTTP or stdio)
        try {
          const upstream = await invokeUpstreamTool(
            serviceCandidate,
            found.name,
            (args?.args && typeof args.args === 'object' ? args.args : {}) as Record<string, unknown>
          );
          if (upstream.handled) {
            return { result: formatMcpToolResult(upstream.result) };
          }
        } catch (err: any) {
          return {
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(
                    {
                      ok: false,
                      artifact: artifact.slug,
                      service: serviceCandidate,
                      tool: found.id,
                      error: err?.message || String(err),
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

        // 2. Fall back to compiled OpenAPI SpliceRuntime when no upstream URL/command exists
        const compiled = await invokeCompiledTool(
          serviceCandidate,
          found.name,
          (args?.args && typeof args.args === 'object' ? args.args : {}) as Record<string, unknown>
        );
        if (compiled.handled) {
          return { result: compiled.result };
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
                    tool: found.id,
                    error: `No upstream MCP endpoint/command or compiled HTTP runtime bundle found for '${serviceCandidate}'.`,
                    hint: `Add a launch command/args or HTTP url to '${serviceCandidate}'s manifest, or run it with 'splice wrap <command>'.`,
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

  return { codeModeTools, handleRpc, close };
}

