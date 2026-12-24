/**
 * Canonical Splice MCP submission contract.
 *
 * This module is the single source of truth for:
 *  - the JSON schema that external coding agents must emit,
 *  - the prompt handed to those agents ("Copy AI Prompt"),
 *  - validation + normalization performed before anything is persisted.
 *
 * The shape intentionally mirrors the existing `marketplace_mcps` table:
 * every top-level field maps onto a real column, and everything that does
 * not have a column (tools, resources, prompts, install spec, ...) lives
 * inside the existing `manifest` JSONB column.
 */

export const MCP_CATEGORY_OPTIONS = [
  'Developer Tools',
  'DevOps & Cloud',
  'Security & Auth',
  'Databases',
  'Communication',
  'AI & ML',
  'Productivity',
  'Monitoring',
] as const;

export const MCP_TRANSPORT_OPTIONS = ['stdio', 'sse', 'streamable-http', 'http'] as const;

export interface McpToolSubmission {
  name: string;
  description?: string;
  inputSchema?: Record<string, unknown>;
  outputSchema?: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface McpManifestSubmission {
  transport?: string;
  command?: string;
  args?: string[];
  url?: string;
  env?: Record<string, string>;
  requiredEnv?: string[];
  tools?: McpToolSubmission[];
  resources?: unknown[];
  prompts?: unknown[];
  dependencies?: string[];
  exampleUseCases?: string[];
  capabilities?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface McpSubmission {
  name: string;
  slug: string;
  version: string;
  shortDescription: string;
  description: string;
  category: string;
  tags: string[];
  logoUrl?: string;
  websiteUrl?: string;
  githubUrl?: string;
  docsUrl?: string;
  transports: string[];
  manifest: McpManifestSubmission;
}

export interface McpValidationResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
  value?: McpSubmission;
}

const MAX_SHORT_DESCRIPTION = 160;
const MAX_NAME = 120;
const MAX_TAGS = 10;

const SECRET_PATTERNS: Array<{ label: string; test: RegExp }> = [
  { label: 'OpenAI-style key', test: /\bsk-[A-Za-z0-9_-]{12,}/ },
  { label: 'Stripe key', test: /\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{10,}/ },
  { label: 'GitHub token', test: /\bgh[pousr]_[A-Za-z0-9]{16,}/ },
  { label: 'Google API key', test: /\bAIza[0-9A-Za-z_-]{20,}/ },
  { label: 'Slack token', test: /\bxox[baprs]-[0-9A-Za-z-]{10,}/ },
  { label: 'Anthropic key', test: /\bsk-ant-[A-Za-z0-9_-]{16,}/ },
  { label: 'Bearer token', test: /\bBearer\s+[A-Za-z0-9._-]{16,}/i },
  { label: 'private key block', test: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: 'JWT', test: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { label: 'connection string with password', test: /\b(password|pwd)\s*[:=]\s*\S{4,}/i },
  { label: 'assignment of a secret-looking value', test: /\b(api[_-]?key|secret|token|password)\s*[:=]\s*["']?[A-Za-z0-9._-]{16,}/i },
];

const ENV_NAME_PATTERN = /^[A-Z][A-Z0-9_]*$/;

export function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function asTrimmedString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && item.trim()) out.push(item.trim());
    else if (typeof item === 'number' || typeof item === 'boolean') out.push(String(item));
  }
  return out;
}

function uniqueStrings(values: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const value of values) {
    const key = value.toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

/**
 * Detects anything that looks like a live credential. Used to reject
 * submissions that would leak secrets into a public catalog.
 */
export function findSecretIn(value: unknown, path = '$'): string[] {
  const findings: string[] = [];

  if (typeof value === 'string') {
    for (const { label, test } of SECRET_PATTERNS) {
      if (test.test(value)) {
        findings.push(`${path} looks like a ${label}. Submit variable names only, never secret values.`);
      }
    }
    return findings;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => findings.push(...findSecretIn(item, `${path}[${index}]`)));
    return findings;
  }

  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      findings.push(...findSecretIn(item, `${path}.${key}`));
    }
  }

  return findings;
}

function collectTools(manifest: Record<string, unknown>): McpToolSubmission[] {
  const raw =
    (Array.isArray(manifest.tools) && manifest.tools) ||
    (manifest.capabilities &&
      typeof manifest.capabilities === 'object' &&
      Array.isArray((manifest.capabilities as Record<string, unknown>).tools)
      ? ((manifest.capabilities as Record<string, unknown>).tools as unknown[])
      : []);

  const tools: McpToolSubmission[] = [];
  const seen = new Set<string>();

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const record = entry as Record<string, unknown>;
    const name =
      asTrimmedString(record.name) ||
      asTrimmedString(record.toolName) ||
      asTrimmedString(record.tool);
    if (!name || seen.has(name)) continue;
    seen.add(name);

    const tool: McpToolSubmission = { ...record, name };

    const description = asTrimmedString(record.description) || asTrimmedString(record.summary);
    if (description) tool.description = description;
    else delete tool.description;

    const inputSchema =
      (record.inputSchema && typeof record.inputSchema === 'object'
        ? (record.inputSchema as Record<string, unknown>)
        : undefined) ??
      (record.input_schema && typeof record.input_schema === 'object'
        ? (record.input_schema as Record<string, unknown>)
        : undefined) ??
      (record.parameters && typeof record.parameters === 'object'
        ? (record.parameters as Record<string, unknown>)
        : undefined);
    if (inputSchema) tool.inputSchema = inputSchema;
    else delete tool.inputSchema;

    const outputSchema =
      (record.outputSchema && typeof record.outputSchema === 'object'
        ? (record.outputSchema as Record<string, unknown>)
        : undefined) ??
      (record.output_schema && typeof record.output_schema === 'object'
        ? (record.output_schema as Record<string, unknown>)
        : undefined);
    if (outputSchema) tool.outputSchema = outputSchema;
    else delete tool.outputSchema;

    tools.push(tool);
  }

  return tools;
}

function collectRequiredEnv(manifest: Record<string, unknown>): string[] {
  const candidates: string[] = [];

  const auth = manifest.auth;
  if (auth && typeof auth === 'object') {
    candidates.push(...asStringArray((auth as Record<string, unknown>).requiredEnv));
    candidates.push(...asStringArray((auth as Record<string, unknown>).required_env));
  }
  candidates.push(...asStringArray(manifest.requiredEnv));
  candidates.push(...asStringArray(manifest.required_env));

  const env = manifest.env;
  if (env && typeof env === 'object') {
    candidates.push(...Object.keys(env as Record<string, unknown>));
  }

  const names: string[] = [];
  for (const candidate of candidates) {
    const name = candidate.trim();
    if (!name) continue;
    if (name.includes('=')) continue;
    const normalized = name.toUpperCase().replace(/[^A-Z0-9_]/g, '_');
    if (!ENV_NAME_PATTERN.test(normalized)) continue;
    names.push(normalized);
  }
  return uniqueStrings(names);
}

function normalizeCategory(value: unknown): string {
  const raw = asTrimmedString(value);
  if (!raw) return 'Developer Tools';
  const exact = MCP_CATEGORY_OPTIONS.find((c) => c.toLowerCase() === raw.toLowerCase());
  if (exact) return exact;
  const normalized = raw.toLowerCase();
  const fuzzy = MCP_CATEGORY_OPTIONS.find((c) => c.toLowerCase().includes(normalized) || normalized.includes(c.toLowerCase()));
  return fuzzy ?? 'Developer Tools';
}

function normalizeTransports(value: unknown, manifestTransport: string): string[] {
  const raw = asStringArray(value).map((t) => t.toLowerCase().trim());
  const valid = raw.filter((t) => (MCP_TRANSPORT_OPTIONS as readonly string[]).includes(t));
  if (valid.length > 0) return uniqueStrings(valid);
  const fromManifest = manifestTransport.toLowerCase().trim();
  if ((MCP_TRANSPORT_OPTIONS as readonly string[]).includes(fromManifest)) return [fromManifest];
  return ['stdio'];
}

function deriveShortDescription(description: string, name: string): string {
  const firstSentence = description
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_>`]/g, '')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)[0];
  const candidate = firstSentence || `Model Context Protocol server: ${name}.`;
  return candidate.length > MAX_SHORT_DESCRIPTION ? `${candidate.slice(0, MAX_SHORT_DESCRIPTION - 1).trimEnd()}…` : candidate;
}

function deriveTags(name: string, tools: McpToolSubmission[], manifest: McpManifestSubmission): string[] {
  const tags: string[] = [];
  const nameWords = name
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2);
  tags.push(...nameWords.slice(0, 3));
  tags.push('mcp');
  if (tools.length > 0) tags.push('tools');
  if (Array.isArray(manifest.dependencies) && manifest.dependencies.length > 0) tags.push('self-hosted');
  return uniqueStrings(tags).slice(0, MAX_TAGS);
}

const FLAT_MANIFEST_KEYS = [
  'transport',
  'command',
  'args',
  'url',
  'env',
  'headers',
  'requiredEnv',
  'required_env',
  'auth',
  'tools',
  'resources',
  'prompts',
  'dependencies',
  'exampleUseCases',
  'example_use_cases',
  'capabilities',
] as const;

function unwrapIdeConfig(raw: Record<string, unknown>): {
  normalized: Record<string, unknown>;
  extractedFromIdeConfig: boolean;
} {
  const serverMap =
    (raw.mcpServers && typeof raw.mcpServers === 'object' && !Array.isArray(raw.mcpServers)
      ? (raw.mcpServers as Record<string, unknown>)
      : undefined) ??
    (raw.servers && typeof raw.servers === 'object' && !Array.isArray(raw.servers)
      ? (raw.servers as Record<string, unknown>)
      : undefined) ??
    (raw.mcp &&
    typeof raw.mcp === 'object' &&
    !Array.isArray(raw.mcp) &&
    (raw.mcp as Record<string, unknown>).servers &&
    typeof (raw.mcp as Record<string, unknown>).servers === 'object' &&
    !Array.isArray((raw.mcp as Record<string, unknown>).servers)
      ? ((raw.mcp as Record<string, unknown>).servers as Record<string, unknown>)
      : undefined);

  if (!serverMap) {
    return { normalized: raw, extractedFromIdeConfig: false };
  }

  const entries = Object.entries(serverMap).filter(
    ([key, val]) => key.trim().length > 0 && val && typeof val === 'object' && !Array.isArray(val)
  );
  if (entries.length === 0) {
    return { normalized: raw, extractedFromIdeConfig: false };
  }

  const [serverKey, serverVal] = entries[0];
  const entry = serverVal as Record<string, unknown>;
  const existingManifest =
    raw.manifest && typeof raw.manifest === 'object' && !Array.isArray(raw.manifest)
      ? (raw.manifest as Record<string, unknown>)
      : {};

  const entryUrl = asTrimmedString(entry.url);
  const rawType = asTrimmedString(entry.transport) || asTrimmedString(entry.type);
  const inferredTransport = rawType
    ? rawType.toLowerCase() === 'http' && entryUrl
      ? 'streamable-http'
      : rawType.toLowerCase()
    : entryUrl
      ? 'streamable-http'
      : 'stdio';

  const manifest: Record<string, unknown> = {
    ...entry,
    ...existingManifest,
  };
  if (manifest.transport === undefined) {
    manifest.transport = inferredTransport;
  }

  const transports =
    raw.transports !== undefined
      ? raw.transports
      : rawType
        ? [rawType.toLowerCase() === 'http' ? 'streamable-http' : rawType.toLowerCase()]
        : entryUrl
          ? ['streamable-http']
          : ['stdio'];

  const displayName = asTrimmedString(raw.name) || asTrimmedString(raw.title) || serverKey.trim();
  const shortDescription =
    asTrimmedString(raw.shortDescription) ||
    asTrimmedString(raw.short_description) ||
    asTrimmedString(entry.description) ||
    (asTrimmedString(raw.description) ? '' : `Model Context Protocol server: ${displayName}.`);

  const normalized: Record<string, unknown> = {
    ...raw,
    name: displayName,
    slug: asTrimmedString(raw.slug) || serverKey.trim(),
    transports,
    manifest,
  };
  if (shortDescription) {
    normalized.shortDescription = shortDescription;
  }

  return { normalized, extractedFromIdeConfig: true };
}

/**
 * Validates and normalizes an arbitrary parsed JSON payload into the exact
 * shape persisted by `POST /api/marketplace/mcps`.
 */
export function validateMcpSubmission(input: unknown): McpValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, errors: ['Submission must be a single JSON object.'], warnings };
  }

  const inputObj = input as Record<string, unknown>;
  const { normalized: raw, extractedFromIdeConfig } = unwrapIdeConfig(inputObj);
  if (extractedFromIdeConfig) {
    warnings.push('Imported from IDE MCP config JSON (mcpServers / servers format).');
  }

  const secretFindings = findSecretIn(raw);
  if (secretFindings.length > 0) {
    errors.push(...secretFindings);
  }

  const explicitManifest =
    raw.manifest && typeof raw.manifest === 'object' && !Array.isArray(raw.manifest)
      ? (raw.manifest as Record<string, unknown>)
      : {};

  // Merge flat top-level MCP fields into manifest when callers omit the `manifest` wrapper.
  const flatManifestFields: Record<string, unknown> = {};
  for (const key of FLAT_MANIFEST_KEYS) {
    if (raw[key] !== undefined && explicitManifest[key] === undefined) {
      flatManifestFields[key] = raw[key];
    }
  }

  const rawManifest: Record<string, unknown> = {
    ...flatManifestFields,
    ...explicitManifest,
  };

  const tools = collectTools(rawManifest);

  const name = asTrimmedString(raw.name) || asTrimmedString(raw.title) || asTrimmedString(rawManifest.name);
  if (!name) {
    errors.push('`name` is required.');
  } else if (name.length > MAX_NAME) {
    errors.push(`\`name\` must be ${MAX_NAME} characters or fewer.`);
  }

  const rawSlug = asTrimmedString(raw.slug) || asTrimmedString(rawManifest.slug);
  let slug = rawSlug ? slugify(rawSlug) : slugify(name);
  if (!slug) {
    errors.push('`slug` could not be derived from `name`. Provide a slug made of letters, numbers, dashes or underscores.');
  }
  if (rawSlug && slugify(rawSlug) !== rawSlug.toLowerCase().trim()) {
    warnings.push('`slug` contained unsupported characters and was normalized.');
  }

  const version = asTrimmedString(raw.version) || asTrimmedString(rawManifest.version) || '1.0.0';
  if (!/^\d+\.\d+(\.\d+)?([-+][0-9A-Za-z.-]+)?$/.test(version)) {
    warnings.push(`\`version\` "${version}" is not a standard semver string; it will be stored as provided.`);
  }

  const description = asTrimmedString(raw.description);
  let shortDescription = asTrimmedString(raw.shortDescription) || asTrimmedString(raw.short_description);
  if (!shortDescription) {
    if (description) {
      shortDescription = deriveShortDescription(description, name || 'MCP server');
      warnings.push('`shortDescription` was missing and was derived from `description`.');
    } else {
      errors.push('`shortDescription` is required (max 160 characters).');
    }
  }
  if (shortDescription.length > MAX_SHORT_DESCRIPTION) {
    errors.push(`\`shortDescription\` must be ${MAX_SHORT_DESCRIPTION} characters or fewer.`);
  }

  const category = normalizeCategory(raw.category);
  if (raw.category && normalizeCategory(raw.category) === 'Developer Tools' && asTrimmedString(raw.category).toLowerCase() !== 'developer tools') {
    warnings.push(`Category "${asTrimmedString(raw.category)}" is not a Splice category; stored as "Developer Tools".`);
  }

  let tags = uniqueStrings(asStringArray(raw.tags).map((t) => t.toLowerCase())).slice(0, MAX_TAGS);
  if (tags.length === 0) {
    tags = deriveTags(name || 'mcp', tools, rawManifest as McpManifestSubmission);
    warnings.push('`tags` was missing and was derived from the server name.');
  }
  if (tags.length > MAX_TAGS) {
    warnings.push(`Only the first ${MAX_TAGS} tags were kept.`);
  }

  const urlField = (key: string): string | undefined => {
    const value = asTrimmedString(raw[key]);
    if (!value) return undefined;
    if (!isHttpUrl(value)) {
      errors.push(`\`${key}\` must be an http(s) URL.`);
      return undefined;
    }
    return value.trim();
  };

  const logoUrl = urlField('logoUrl') ?? urlField('logo_url') ?? urlField('imageUrl');
  const websiteUrl = urlField('websiteUrl') ?? urlField('website_url');
  const githubUrl = urlField('githubUrl') ?? urlField('github_url') ?? urlField('repositoryUrl');
  const docsUrl = urlField('docsUrl') ?? urlField('docs_url') ?? urlField('documentationUrl');

  const manifestTransport = asTrimmedString(rawManifest.transport);
  const transports = normalizeTransports(raw.transports, manifestTransport);

  const requiredEnv = collectRequiredEnv(rawManifest);

  const manifest: McpManifestSubmission = {
    ...rawManifest,
    tools,
    resources: Array.isArray(rawManifest.resources) ? rawManifest.resources : [],
    prompts: Array.isArray(rawManifest.prompts) ? rawManifest.prompts : [],
    dependencies: asStringArray(rawManifest.dependencies),
    exampleUseCases: asStringArray(rawManifest.exampleUseCases ?? rawManifest.example_use_cases),
  };
  manifest.requiredEnv = requiredEnv;
  if (manifestTransport) manifest.transport = manifestTransport;

  if (tools.length === 0) {
    warnings.push('No tools were found in `manifest.tools`. Splice can still publish the listing, but it will show 0 tools.');
  }

  if (errors.length > 0) {
    return { ok: false, errors, warnings };
  }

  const value: McpSubmission = {
    name: name!,
    slug,
    version,
    shortDescription: shortDescription!,
    description,
    category,
    tags,
    transports,
    manifest,
  };
  if (logoUrl) value.logoUrl = logoUrl;
  if (websiteUrl) value.websiteUrl = websiteUrl;
  if (githubUrl) value.githubUrl = githubUrl;
  if (docsUrl) value.docsUrl = docsUrl;

  return { ok: true, errors, warnings, value };
}

/**
 * Parses a JSON payload that may be wrapped in Markdown fences or surrounded
 * by prose. Returns the parsed object or an error message.
 */
export function extractJsonObject(text: string): { ok: true; value: unknown } | { ok: false; error: string } {
  const trimmed = (text || '').trim();
  if (!trimmed) return { ok: false, error: 'The model returned an empty response.' };

  const withoutFences = trimmed
    .replace(/^\s*```(?:json|jsonc)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim();

  const candidates = [withoutFences, trimmed];

  const braceStart = withoutFences.indexOf('{');
  const braceEnd = withoutFences.lastIndexOf('}');
  if (braceStart !== -1 && braceEnd > braceStart) {
    candidates.push(withoutFences.slice(braceStart, braceEnd + 1));
  }

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { ok: true, value: parsed };
      }
    } catch {
      // try next candidate
    }
  }

  return {
    ok: false,
    error: 'The model response was not valid JSON. Paste the JSON manually or retry generation.',
  };
}

/**
 * The prompt handed to an external coding agent. It instructs the agent to
 * inspect the real implementation and emit exactly one Splice submission JSON.
 */
export function buildMcpExtractionPrompt(): string {
  return `You are inspecting a Model Context Protocol (MCP) server implementation and producing a Splice marketplace submission.

TASK
Read the actual source code in this repository. Do NOT guess from the README alone, and do NOT invent capabilities that are not implemented. Then emit ONE JSON object describing the server.

WHAT TO INSPECT
1. Locate the MCP server entry point and read it.
2. Identify the server name and its description (from the server registration/constructor or package metadata).
3. Identify the server capabilities it declares (tools, resources, prompts, logging, completions...).
4. Inspect EVERY tool that is registered. For each tool capture:
   - the exact tool name,
   - its description,
   - its input schema (JSON Schema for the arguments, including required fields),
   - its output/result expectations (output schema or documented return shape) when available.
5. Identify any resources and prompts the server exposes, if it supports them.
6. Identify the transport mechanism (stdio, SSE, or Streamable HTTP) from the server code and the client entry point.
7. Identify the configuration requirements: the launch command, its arguments, the remote URL for HTTP transports, and any config file the server reads.
8. Identify the environment variables the server reads. Report the VARIABLE NAMES ONLY — never the values.
9. Identify runtime and dependency requirements (runtime version, language, key packages, external binaries such as docker or git).
10. Identify the project's public repository URL, documentation URL, and website URL if they exist in the code, package metadata, or README links.
11. Identify a logo/image URL if the project ships one (for example a referenced asset or an og:image URL). If no logo exists, omit the field entirely — never fabricate one.
12. Understand the intended use cases of the server from the tool semantics.

STRICT OUTPUT RULES
- Output MUST be a single valid JSON object.
- Output MUST NOT contain Markdown code fences.
- Output MUST NOT contain any introductory or explanatory text before or after the JSON.
- Output MUST NOT contain undefined or placeholder values (no "TODO", no "example.com", no "<your-key>").
- Output MUST include every tool you found, with its full name, description and input schema preserved exactly.
- Use empty arrays ([]) for list fields that have no entries; do not omit them.
- Use null for scalar fields that could not be discovered, except for \`logoUrl\`, which must be omitted when unknown.
- NEVER output API keys, passwords, tokens, private keys, connection strings with credentials, or any other secret value. Environment variables are referenced by NAME only.
- Output only the JSON object, nothing else.

OUTPUT SCHEMA
{
  "name": "Server display name",
  "slug": "url-safe-slug",
  "version": "1.0.0",
  "shortDescription": "One sentence under 160 characters",
  "description": "Detailed markdown description of the server, its tools and workflows",
  "category": "Developer Tools | DevOps & Cloud | Security & Auth | Databases | Communication | AI & ML | Productivity | Monitoring",
  "tags": ["lowercase-tag", "another-tag"],
  "logoUrl": "https://example.org/logo.png",
  "websiteUrl": "https://example.org",
  "githubUrl": "https://github.com/org/repo",
  "docsUrl": "https://docs.example.org",
  "transports": ["stdio"],
  "manifest": {
    "transport": "stdio",
    "command": "npx",
    "args": ["-y", "@scope/server"],
    "url": null,
    "env": { "ACME_API_KEY": "\${ACME_API_KEY}" },
    "requiredEnv": ["ACME_API_KEY"],
    "tools": [
      {
        "name": "tool_name",
        "description": "What the tool does",
        "inputSchema": {
          "type": "object",
          "properties": {
            "param": { "type": "string", "description": "Parameter description" }
          },
          "required": ["param"]
        },
        "outputSchema": { "type": "object" }
      }
    ],
    "resources": [],
    "prompts": [],
    "dependencies": ["node >= 18", "@modelcontextprotocol/sdk"],
    "exampleUseCases": ["A concrete request a developer would make"]
  }
}

FIELD NOTES
- \`url\` is the remote endpoint for HTTP transports; use null for stdio servers.
- \`env\` maps variable names to "\${VARIABLE_NAME}" placeholders only — never real values.
- \`requiredEnv\` lists the variable names a user must set before the server runs.
- \`transports\` lists every transport the server supports.
- Keep \`logoUrl\`, \`websiteUrl\`, \`githubUrl\` and \`docsUrl\` only when a real URL was discovered.`;
}

/**
 * Human-readable summary used by the UI feedback area.
 */
export function summarizeSubmission(value: McpSubmission): string[] {
  const lines: string[] = [];
  const toolCount = value.manifest.tools?.length ?? 0;
  lines.push(`${value.name} · ${toolCount} tool${toolCount === 1 ? '' : 's'} · ${value.transports.join(', ')}`);
  if (value.manifest.requiredEnv?.length) {
    lines.push(`Requires env: ${value.manifest.requiredEnv.join(', ')}`);
  }
  if (value.logoUrl) lines.push('Logo URL attached.');
  return lines;
}
