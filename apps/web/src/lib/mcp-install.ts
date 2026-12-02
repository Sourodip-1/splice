/**
 * Derives the real install instructions for an MCP listing from the manifest
 * that was captured when the server was submitted. Nothing here is hardcoded
 * per provider: when the publisher supplied a launch command or a remote URL
 * we use it, and only fall back to the Splice CLI when the manifest does not
 * describe how the server is started.
 */

export type McpInstallKind = 'splice' | 'stdio' | 'http';

export interface McpInstallSpec {
  kind: McpInstallKind;
  command?: string;
  args?: string[];
  url?: string;
  transport?: string;
  env?: Record<string, string>;
  requiredEnv: string[];
}

const ENV_NAME_PATTERN = /^[A-Z][A-Z0-9_]*$/;

function readEnvNames(manifest: any): string[] {
  const names = new Set<string>();

  const push = (value: unknown) => {
    if (typeof value !== 'string') return;
    const trimmed = value.trim();
    if (!trimmed || trimmed.includes('=')) return;
    const normalized = trimmed.toUpperCase().replace(/[^A-Z0-9_]/g, '_');
    if (ENV_NAME_PATTERN.test(normalized)) names.add(normalized);
  };

  if (Array.isArray(manifest?.auth?.requiredEnv)) manifest.auth.requiredEnv.forEach(push);
  if (Array.isArray(manifest?.requiredEnv)) manifest.requiredEnv.forEach(push);
  if (manifest?.env && typeof manifest.env === 'object') {
    Object.keys(manifest.env).forEach(push);
  }

  return Array.from(names);
}

export function deriveInstallSpec(manifest: any, slug: string): McpInstallSpec {
  const requiredEnv = readEnvNames(manifest);
  const transport = typeof manifest?.transport === 'string' ? manifest.transport : undefined;
  const command = typeof manifest?.command === 'string' ? manifest.command.trim() : '';
  const args = Array.isArray(manifest?.args)
    ? manifest.args.filter((a: unknown): a is string => typeof a === 'string')
    : [];
  const url = typeof manifest?.url === 'string' ? manifest.url.trim() : '';

  if (url && /^https?:\/\//i.test(url)) {
    return { kind: 'http', url, transport: transport || 'streamable-http', requiredEnv };
  }

  if (command) {
    return { kind: 'stdio', command, args, transport: transport || 'stdio', requiredEnv };
  }

  return { kind: 'splice', transport: transport || 'stdio', requiredEnv };
}

/**
 * The command a developer copies to install this specific server.
 */
export function buildCliCommand(spec: McpInstallSpec, slug: string): string {
  if (spec.kind === 'http' && spec.url) return spec.url;
  if (spec.kind === 'stdio' && spec.command) {
    return [spec.command, ...(spec.args || [])].join(' ').trim();
  }
  return `npx @splice-mcp/splice add ${slug}`;
}

function envBlock(requiredEnv: string[]): Record<string, string> {
  return Object.fromEntries(requiredEnv.map((key) => [key, `\${${key}}`]));
}

export type McpIde = 'cursor' | 'claude' | 'antigravity' | 'vscode';

export function buildIdeConfig(spec: McpInstallSpec, slug: string, ide: McpIde): string {
  const env = spec.requiredEnv.length > 0 ? { env: envBlock(spec.requiredEnv) } : {};

  let server: Record<string, unknown>;

  if (spec.kind === 'http' && spec.url) {
    server = {
      type: spec.transport === 'sse' ? 'sse' : 'http',
      url: spec.url,
      ...env,
    };
  } else if (spec.kind === 'stdio' && spec.command) {
    server = {
      command: spec.command,
      ...(spec.args && spec.args.length > 0 ? { args: spec.args } : {}),
      ...env,
    };
  } else {
    server = {
      command: 'npx',
      args: ['-y', '@splice-mcp/splice', 'run', slug],
      ...env,
    };
  }

  let config: Record<string, unknown>;

  if (ide === 'antigravity') {
    config = { mcp: { servers: { [slug]: server } } };
  } else if (ide === 'vscode') {
    config = { 'mcp.servers': { [slug]: server } };
  } else {
    config = { mcpServers: { [slug]: server } };
  }

  return JSON.stringify(config, null, 2);
}

export function ideConfigPath(ide: McpIde): string {
  switch (ide) {
    case 'cursor':
      return '~/.cursor/mcp.json';
    case 'claude':
      return 'claude_desktop_config.json';
    case 'antigravity':
      return '~/.gemini/antigravity/config.json';
    case 'vscode':
      return '.vscode/settings.json';
  }
}
