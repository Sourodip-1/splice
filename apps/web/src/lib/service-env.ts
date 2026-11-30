export const KNOWN_SERVICE_AUTH_ENV: Record<string, string[]> = {
  stripe: ['STRIPE_SECRET_KEY'],
  github: ['GITHUB_TOKEN'],
  slack: ['SLACK_BOT_TOKEN'],
  linear: ['LINEAR_API_KEY'],
  notion: ['NOTION_API_KEY'],
  twilio: ['TWILIO_ACCOUNT_SID', 'TWILIO_AUTH_TOKEN'],
  resend: ['RESEND_API_KEY'],
  sendgrid: ['SENDGRID_API_KEY'],
  postmark: ['POSTMARK_SERVER_TOKEN'],
  mailgun: ['MAILGUN_API_KEY'],
  openai: ['OPENAI_API_KEY'],
  anthropic: ['ANTHROPIC_API_KEY'],
  sentry: ['SENTRY_AUTH_TOKEN'],
  supabase: ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'],
  neon: ['NEON_API_KEY'],
  postgres: ['DATABASE_URL'],
  postgresql: ['DATABASE_URL'],
  mongodb: ['MONGODB_URI'],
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
  hubspot: ['HUBSPOT_ACCESS_TOKEN'],
  airtable: ['AIRTABLE_API_KEY'],
  datadog: ['DD_API_KEY', 'DD_APP_KEY'],
  pagerduty: ['PAGERDUTY_API_KEY'],
  discord: ['DISCORD_BOT_TOKEN'],
  telegram: ['TELEGRAM_BOT_TOKEN'],
  spotify: ['SPOTIFY_ACCESS_TOKEN'],
  'brave-search': ['BRAVE_API_KEY'],
  brave: ['BRAVE_API_KEY'],
  firecrawl: ['FIRECRAWL_API_KEY'],
  elevenlabs: ['ELEVENLABS_API_KEY'],
  figma: ['FIGMA_PERSONAL_ACCESS_TOKEN'],
  pinecone: ['PINECONE_API_KEY'],
};

function inferSingle(slug: string): string[] {
  const clean = slug.toLowerCase().replace(/^[@/]/, '').trim();
  if (!clean) return [];
  if (KNOWN_SERVICE_AUTH_ENV[clean]) {
    return KNOWN_SERVICE_AUTH_ENV[clean];
  }
  for (const [key, vars] of Object.entries(KNOWN_SERVICE_AUTH_ENV)) {
    if (clean === key || clean.startsWith(`${key}-`) || clean.endsWith(`-${key}`) || clean.includes(`-${key}-`)) {
      return vars;
    }
  }
  return [];
}

/**
 * Resolve required environment variable names for an MCP or CoWork Bundle.
 * Returns an empty array for zero-auth MCPs.
 */
export function getRequiredEnvVars(
  slug: string,
  explicitEnv?: string[] | null,
  componentMcps?: string[] | null
): string[] {
  const result = new Set<string>();
  if (Array.isArray(explicitEnv)) {
    for (const v of explicitEnv) {
      if (typeof v === 'string' && v.trim()) result.add(v.trim());
    }
  }
  if (result.size === 0 && slug) {
    for (const v of inferSingle(slug)) result.add(v);
  }
  if (Array.isArray(componentMcps)) {
    for (const m of componentMcps) {
      for (const v of inferSingle(m)) result.add(v);
    }
  }
  return Array.from(result);
}

export interface EnvSetupGuidePayload {
  slug: string;
  title: string;
  cli: string;
  requiredEnv: string[];
}

export const ENV_GUIDE_EVENT = 'splice:env-setup-guide';
export const HIDE_ENV_GUIDE_KEY = 'splice-hide-env-guide';

/**
 * Trigger the animated Env Setup popup after copying a CLI command,
 * ONLY if the MCP or bundle requires at least one environment variable.
 */
export function dispatchEnvSetupGuide(payload: EnvSetupGuidePayload): void {
  if (typeof window === 'undefined') return;
  if (!payload.requiredEnv || payload.requiredEnv.length === 0) return;
  try {
    if (localStorage.getItem(HIDE_ENV_GUIDE_KEY) === '1') return;
  } catch {
    // Ignore storage access restrictions
  }
  window.dispatchEvent(new CustomEvent<EnvSetupGuidePayload>(ENV_GUIDE_EVENT, { detail: payload }));
}

/**
 * Sample realistic token preview for an env var name (for visual illustration only).
 */
export function getSampleTokenForEnv(envKey: string): string {
  if (envKey.includes('RESEND')) return 're_9fA2xK8m_49apdK4j5Hbusz';
  if (envKey.includes('STRIPE')) return 'sk_live_51N9xK2eZvKYlo2C';
  if (envKey.includes('GITHUB')) return 'ghp_8xK2mN9qR4vW7pL3zT';
  if (envKey.includes('SENDGRID')) return 'SG.x8K2mN9q.R4vW7pL3zT9';
  if (envKey.includes('OPENAI')) return 'sk-proj-9fA2xK8mR4vW7p';
  if (envKey.includes('ANTHROPIC')) return 'sk-ant-api03-9fA2xK8m';
  if (envKey.includes('SLACK')) return 'xoxb-1234567890-abcdef';
  if (envKey.includes('DATABASE_URL')) return 'postgres://user:pass@host/db';
  return 'tok_live_9fA2xK8mR4vW7pL3';
}

