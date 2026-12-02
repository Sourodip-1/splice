import { neon } from '@neondatabase/serverless';
import { randomBytes } from 'node:crypto';
import { SpliceBundle } from '@splice-mcp/core';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../../bundles');

export function getDb(unpooled = false) {
  const url = unpooled
    ? (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL)
    : (process.env.DATABASE_URL || process.env.DATABASE_URL_UNPOOLED);

  if (!url) return null;
  return neon(url);
}

/**
 * Initializes the Postgres tables in Neon
 */
export async function initDb(): Promise<boolean> {
  const sql = getDb(true); // use direct/unpooled connection for schema migrations
  if (!sql) {
    console.warn('[Splice Neon] No DATABASE_URL configured');
    return false;
  }

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS splices (
        id TEXT PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        version TEXT NOT NULL DEFAULT '1.0.0',
        description TEXT,
        base_url TEXT NOT NULL,
        endpoints JSONB NOT NULL,
        type_definitions JSONB,
        metrics JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_splices_name ON splices(name);
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS community_mcps (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        github_url TEXT,
        install_cmd TEXT,
        category TEXT,
        source TEXT DEFAULT 'mcpmarket',
        stars INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_community_mcps_slug ON community_mcps(slug);
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_community_mcps_category ON community_mcps(category);
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        avatar_url TEXT,
        provider TEXT NOT NULL DEFAULT 'email',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS user_cowork_pipelines (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        strands JSONB NOT NULL DEFAULT '[]',
        script TEXT NOT NULL,
        environment JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_user_cowork_pipelines_user_id ON user_cowork_pipelines(user_id);
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS cowork_bundles (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        slug TEXT NOT NULL,
        title TEXT NOT NULL,
        user_prompt TEXT NOT NULL,
        mcps JSONB NOT NULL,
        description TEXT,
        system_instructions TEXT,
        sample_capabilities JSONB DEFAULT '[]',
        required_env JSONB DEFAULT '[]',
        is_public BOOLEAN DEFAULT true,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_cowork_bundles_slug ON cowork_bundles(slug);
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_cowork_bundles_user ON cowork_bundles(user_id);
    `;

    // 1. User table migrations: bio, username, is_verified, onboarded
    await sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS username TEXT;
    `;
    await sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT DEFAULT '';
    `;
    await sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;
    `;
    await sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS onboarded BOOLEAN DEFAULT false;
    `;
    await sql`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username) WHERE username IS NOT NULL;
    `;

    // 2. User Preferences (onboarding, coding envs, interests, locale)
    await sql`
      CREATE TABLE IF NOT EXISTS user_preferences (
        user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        role TEXT,
        environments JSONB DEFAULT '[]',
        goals JSONB DEFAULT '[]',
        categories JSONB DEFAULT '[]',
        locale TEXT DEFAULT 'en',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    // 3. Marketplace MCPs (Submitted by users or curated ecosystem)
    await sql`
      CREATE TABLE IF NOT EXISTS marketplace_mcps (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        short_description TEXT NOT NULL,
        description TEXT,
        logo_url TEXT,
        website_url TEXT,
        github_url TEXT,
        docs_url TEXT,
        category TEXT NOT NULL,
        tags JSONB NOT NULL DEFAULT '[]',
        search_keywords JSONB NOT NULL DEFAULT '[]',
        transports JSONB NOT NULL DEFAULT '["stdio"]',
        manifest JSONB NOT NULL DEFAULT '{}',
        version TEXT NOT NULL DEFAULT '1.0.0',
        is_public BOOLEAN NOT NULL DEFAULT true,
        is_draft BOOLEAN NOT NULL DEFAULT false,
        saves_count INTEGER NOT NULL DEFAULT 0,
        views_count INTEGER NOT NULL DEFAULT 0,
        rating_avg NUMERIC(3,2) NOT NULL DEFAULT 0.00,
        rating_count INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_mcps_slug ON marketplace_mcps(slug);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_mcps_user ON marketplace_mcps(user_id);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_mcps_category ON marketplace_mcps(category);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_mcps_public ON marketplace_mcps(is_public, is_draft);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_mcps_user_slug ON marketplace_mcps(user_id, slug);
    `;

    // 3b. Ensure every marketplace_mcps column exists (older databases predate some fields)
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS logo_url TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS website_url TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS github_url TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS docs_url TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS description TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS search_keywords JSONB NOT NULL DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS transports JSONB NOT NULL DEFAULT '["stdio"]';
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS manifest JSONB NOT NULL DEFAULT '{}';
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT true;
    `;
    await sql`
      ALTER TABLE marketplace_mcps ADD COLUMN IF NOT EXISTS is_draft BOOLEAN NOT NULL DEFAULT false;
    `;

    // 4. MCP Versions & Changelogs
    await sql`
      CREATE TABLE IF NOT EXISTS marketplace_mcp_versions (
        id TEXT PRIMARY KEY,
        mcp_id TEXT NOT NULL REFERENCES marketplace_mcps(id) ON DELETE CASCADE,
        version TEXT NOT NULL,
        changelog TEXT,
        manifest JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_mcp_versions_mcp_id ON marketplace_mcp_versions(mcp_id);
    `;

    // 5. Marketplace Bundles
    await sql`
      CREATE TABLE IF NOT EXISTS marketplace_bundles (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        short_description TEXT NOT NULL,
        description TEXT,
        logo_url TEXT,
        category TEXT NOT NULL,
        tags JSONB NOT NULL DEFAULT '[]',
        search_keywords JSONB NOT NULL DEFAULT '[]',
        mcps JSONB NOT NULL DEFAULT '[]',
        tools JSONB NOT NULL DEFAULT '[]',
        system_instructions TEXT,
        example_use_cases JSONB DEFAULT '[]',
        required_env JSONB DEFAULT '[]',
        version TEXT NOT NULL DEFAULT '1.0.0',
        changelog TEXT,
        forked_from_id TEXT REFERENCES marketplace_bundles(id) ON DELETE SET NULL,
        is_public BOOLEAN NOT NULL DEFAULT true,
        is_draft BOOLEAN NOT NULL DEFAULT false,
        saves_count INTEGER NOT NULL DEFAULT 0,
        views_count INTEGER NOT NULL DEFAULT 0,
        rating_avg NUMERIC(3,2) NOT NULL DEFAULT 0.00,
        rating_count INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_bundles_slug ON marketplace_bundles(slug);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_bundles_user ON marketplace_bundles(user_id);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_bundles_category ON marketplace_bundles(category);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_bundles_public ON marketplace_bundles(is_public, is_draft);
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_bundles_user_slug ON marketplace_bundles(user_id, slug);
    `;

    // 5b. Ensure every marketplace_bundles column exists (older databases predate some fields)
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS logo_url TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS description TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS tools JSONB NOT NULL DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS mcps JSONB NOT NULL DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS search_keywords JSONB NOT NULL DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS example_use_cases JSONB DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS required_env JSONB DEFAULT '[]';
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS changelog TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS forked_from_id TEXT;
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT true;
    `;
    await sql`
      ALTER TABLE marketplace_bundles ADD COLUMN IF NOT EXISTS is_draft BOOLEAN NOT NULL DEFAULT false;
    `;

    // 6. Bundle Versions
    await sql`
      CREATE TABLE IF NOT EXISTS marketplace_bundle_versions (
        id TEXT PRIMARY KEY,
        bundle_id TEXT NOT NULL REFERENCES marketplace_bundles(id) ON DELETE CASCADE,
        version TEXT NOT NULL,
        changelog TEXT,
        bundle_snapshot JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_bundle_versions_bundle_id ON marketplace_bundle_versions(bundle_id);
    `;

    // 7. Saved Items Library (MCPs and Bundles)
    await sql`
      CREATE TABLE IF NOT EXISTS saved_items (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (user_id, item_type, item_id)
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_saved_items_user ON saved_items(user_id);
    `;

    // 8. Reviews & Ratings for MCPs
    await sql`
      CREATE TABLE IF NOT EXISTS mcp_reviews (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        mcp_id TEXT NOT NULL REFERENCES marketplace_mcps(id) ON DELETE CASCADE,
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        review TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (user_id, mcp_id)
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_mcp_reviews_mcp ON mcp_reviews(mcp_id);
    `;

    // 9. Reviews & Ratings for Bundles
    await sql`
      CREATE TABLE IF NOT EXISTS bundle_reviews (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        bundle_id TEXT NOT NULL REFERENCES marketplace_bundles(id) ON DELETE CASCADE,
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        review TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (user_id, bundle_id)
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_bundle_reviews_bundle ON bundle_reviews(bundle_id);
    `;

    // 10. Marketplace Reports
    await sql`
      CREATE TABLE IF NOT EXISTS marketplace_reports (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        reason TEXT NOT NULL,
        details TEXT,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_marketplace_reports_status ON marketplace_reports(status);
    `;

    // 11. User Activity Log
    await sql`
      CREATE TABLE IF NOT EXISTS user_activities (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        action TEXT NOT NULL,
        item_type TEXT,
        item_id TEXT,
        item_title TEXT,
        details JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_user_activities_user ON user_activities(user_id);
    `;

    // 12. Seed initial marketplace MCPs & Bundles if empty
    await seedInitialMarketplace(sql);

    console.log('✅ [Splice Neon] Database tables initialized successfully.');
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to initialize database tables:', err.message);
    return false;
  }
}

/**
 * Seeds initial curated MCPs and Bundles into the marketplace if empty
 */
async function seedInitialMarketplace(sql: any): Promise<void> {
  try {
    // 1. Ensure verified system core user exists
    await sql`
      INSERT INTO users (id, email, name, avatar_url, provider, username, bio, is_verified, onboarded, updated_at)
      VALUES (
        'usr_splice_core',
        'core@postpipe.in',
        'Splice Core Team',
        'https://api.dicebear.com/7.x/identicon/svg?seed=splice_core',
        'system',
        'splice',
        'Official Splice ecosystem and core MCP optimization team.',
        true,
        true,
        NOW()
      )
      ON CONFLICT (email) DO UPDATE SET
        username = 'splice',
        is_verified = true,
        updated_at = NOW();
    `;

    // 2. Check if marketplace_mcps is empty
    const mcpCount = await sql`SELECT COUNT(*)::int as count FROM marketplace_mcps;`;
    if (mcpCount[0]?.count === 0) {
      console.log('🌱 [Splice Neon] Seeding initial curated MCPs...');
      const seedMcps = [
        {
          slug: 'docker',
          name: 'Docker Engine & Containers',
          shortDescription: 'Inspect, manage, and restart local or remote Docker containers via socket or HTTP.',
          description: 'Official Splice Code Mode MCP server for Docker. Connects directly to local `/var/run/docker.sock` without cloud proxy latency. Enables AI agents to list containers, inspect logs, monitor resource metrics, restart crashed containers, and manage volumes in 1 turn under 400 tokens.',
          category: 'DevOps & Cloud',
          tags: ['docker', 'containers', 'devops', 'infra', 'virtualization'],
          keywords: ['docker', 'containers', 'restart', 'logs', 'daemon', 'socket'],
          transports: ['stdio', 'http'],
          version: '1.2.0',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'containers_list', description: 'List all running and stopped containers', inputSchema: { type: 'object', properties: { all: { type: 'boolean' } } } },
              { name: 'container_inspect', description: 'Detailed inspection of container state and environment', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
              { name: 'container_restart', description: 'Restart a container by ID or name', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
              { name: 'container_logs', description: 'Fetch tail logs from a container', inputSchema: { type: 'object', properties: { id: { type: 'string' }, tail: { type: 'number' } }, required: ['id'] } }
            ]
          }
        },
        {
          slug: 'github',
          name: 'GitHub REST & GraphQL API',
          shortDescription: 'Full repository, issue, pull request, workflow, and commit automation for AI agents.',
          description: 'Splice-compiled GitHub Code Mode MCP server. Compresses GitHub’s massive 1,100+ endpoint OpenAPI surface into 3 unified meta-tools. Allows Claude, Cursor, and Antigravity to triage issues, review pull request diffs, trigger GitHub Actions, and search code with zero context bloat.',
          category: 'Developer Tools',
          tags: ['github', 'git', 'repos', 'pull-requests', 'ci-cd', 'issues'],
          keywords: ['github', 'issues', 'pull requests', 'commits', 'actions', 'diff'],
          transports: ['stdio', 'http'],
          version: '2.1.0',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'repos_search', description: 'Search public or private repositories', inputSchema: { type: 'object', properties: { query: { type: 'string' } } } },
              { name: 'issues_create', description: 'Create an issue on a repository', inputSchema: { type: 'object', properties: { owner: { type: 'string' }, repo: { type: 'string' }, title: { type: 'string' }, body: { type: 'string' } }, required: ['owner', 'repo', 'title'] } },
              { name: 'pulls_get_diff', description: 'Get unified diff for pull request', inputSchema: { type: 'object', properties: { owner: { type: 'string' }, repo: { type: 'string' }, pull_number: { type: 'number' } }, required: ['owner', 'repo', 'pull_number'] } }
            ]
          }
        },
        {
          slug: 'slack',
          name: 'Slack Web API & Channels',
          shortDescription: 'Post messages, triage incident alerts, search channels, and manage threads.',
          description: 'High-speed Slack integration for developer agents. Post incident summaries, dispatch interactive alerts, read channel history, and thread updates directly from your agent workflows without leaking tokens.',
          category: 'Communication',
          tags: ['slack', 'chat', 'alerts', 'incident-response', 'notifications'],
          keywords: ['slack', 'channels', 'messages', 'threads', 'notifications'],
          transports: ['stdio', 'http'],
          version: '1.4.0',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'chat_postMessage', description: 'Send a message to a Slack channel', inputSchema: { type: 'object', properties: { channel: { type: 'string' }, text: { type: 'string' } }, required: ['channel', 'text'] } },
              { name: 'conversations_history', description: 'Fetch recent messages from a channel', inputSchema: { type: 'object', properties: { channel: { type: 'string' }, limit: { type: 'number' } }, required: ['channel'] } }
            ]
          }
        },
        {
          slug: 'stripe',
          name: 'Stripe Billing & Payments',
          shortDescription: 'Audit customer subscriptions, inspect failed charges, and dispute transactions.',
          description: 'Autonomous Stripe Code Mode server. Query customer accounts, inspect webhook events, resolve disputed charges, and generate payment reports in a secure, sandboxed isolate.',
          category: 'Payments & Finance',
          tags: ['stripe', 'payments', 'billing', 'invoices', 'subscriptions'],
          keywords: ['stripe', 'charges', 'customers', 'cards', 'invoices'],
          transports: ['stdio', 'http'],
          version: '1.1.0',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'charges_list', description: 'List recent payment charges with status filters', inputSchema: { type: 'object', properties: { limit: { type: 'number' }, status: { type: 'string' } } } },
              { name: 'customers_retrieve', description: 'Retrieve customer details by ID', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } }
            ]
          }
        },
        {
          slug: 'postgres',
          name: 'PostgreSQL & Neon Lakebase',
          shortDescription: 'Schema inspection, query analysis, migration verification, and table management.',
          description: 'Read-only and read-write Postgres MCP server. Execute parameterized queries, inspect table structures, audit query plans, and cross-reference records with other tools.',
          category: 'Databases & Storage',
          tags: ['postgres', 'sql', 'database', 'neon', 'tables', 'queries'],
          keywords: ['postgres', 'sql', 'neon', 'select', 'schema', 'tables'],
          transports: ['stdio', 'http'],
          version: '1.3.0',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'query', description: 'Execute safe SQL query with parameter binding', inputSchema: { type: 'object', properties: { sql: { type: 'string' }, params: { type: 'array' } }, required: ['sql'] } },
              { name: 'schema_inspect', description: 'Inspect all tables, columns, and foreign keys', inputSchema: { type: 'object', properties: {} } }
            ]
          }
        },
        {
          slug: 'linear',
          name: 'Linear Issue Tracking',
          shortDescription: 'Streamlined project management, cycle planning, and bug filing for engineering teams.',
          description: 'High-speed Linear Code Mode server. Read and create issues, update project cycles, assign reviewers, and cross-reference bug tickets with GitHub pull requests.',
          category: 'Productivity',
          tags: ['linear', 'issues', 'project-management', 'sprints', 'bugs'],
          keywords: ['linear', 'tickets', 'issues', 'sprints', 'cycles'],
          transports: ['stdio', 'http'],
          version: '1.0.5',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'issue_create', description: 'Create an issue in a team project', inputSchema: { type: 'object', properties: { title: { type: 'string' }, teamId: { type: 'string' }, description: { type: 'string' } }, required: ['title', 'teamId'] } },
              { name: 'issues_search', description: 'Search issues by state or keyword', inputSchema: { type: 'object', properties: { query: { type: 'string' } } } }
            ]
          }
        },
        {
          slug: '1password',
          name: '1Password Vaults & Secrets',
          shortDescription: 'Audit credentials, rotate API keys, and manage enterprise vault items securely.',
          description: '1Password Events and Vaults API MCP. Audit credential usage, verify security policies, rotate CI/CD secrets, and flag compromised tokens without exposing secret values to AI context.',
          category: 'Security & Auth',
          tags: ['1password', 'security', 'vaults', 'secrets', 'passwords', 'rotation'],
          keywords: ['1password', 'vaults', 'secrets', 'credentials', 'tokens'],
          transports: ['stdio', 'http'],
          version: '1.0.2',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'vaults_list', description: 'List available vaults', inputSchema: { type: 'object', properties: {} } },
              { name: 'items_search', description: 'Search items by tag or service', inputSchema: { type: 'object', properties: { filter: { type: 'string' } } } }
            ]
          }
        },
        {
          slug: 'sentry',
          name: 'Sentry Error Monitoring',
          shortDescription: 'Locate exception stack traces, triage production errors, and monitor release health.',
          description: 'Sentry Code Mode MCP server. Query unresolved exceptions, inspect stack traces, fetch breadcrumbs, and cross-reference crashes with GitHub commits in 1 turn.',
          category: 'DevOps & Cloud',
          tags: ['sentry', 'errors', 'monitoring', 'observability', 'stacktrace'],
          keywords: ['sentry', 'exceptions', 'stacktrace', 'crashes', 'errors'],
          transports: ['stdio', 'http'],
          version: '1.2.1',
          manifest: {
            transport: 'stdio',
            tools: [
              { name: 'issues_list', description: 'List unresolved production errors', inputSchema: { type: 'object', properties: { project: { type: 'string' }, query: { type: 'string' } } } },
              { name: 'issue_details', description: 'Get stacktrace and breadcrumbs for an issue', inputSchema: { type: 'object', properties: { issueId: { type: 'string' } }, required: ['issueId'] } }
            ]
          }
        }
      ];

      for (const m of seedMcps) {
        const id = `mcp_${m.slug}`;
        await sql`
          INSERT INTO marketplace_mcps (
            id, user_id, slug, name, short_description, description, category, tags,
            search_keywords, transports, manifest, version, is_public, is_draft, updated_at
          ) VALUES (
            ${id}, 'usr_splice_core', ${m.slug}, ${m.name}, ${m.shortDescription}, ${m.description},
            ${m.category}, ${JSON.stringify(m.tags)}::jsonb, ${JSON.stringify(m.keywords)}::jsonb,
            ${JSON.stringify(m.transports)}::jsonb, ${JSON.stringify(m.manifest)}::jsonb,
            ${m.version}, true, false, NOW()
          )
          ON CONFLICT (slug) DO NOTHING;
        `;
      }
    }

    // 3. Check if marketplace_bundles is empty
    const bundleCount = await sql`SELECT COUNT(*)::int as count FROM marketplace_bundles;`;
    if (bundleCount[0]?.count === 0) {
      console.log('🌱 [Splice Neon] Seeding initial curated Bundles...');
      const seedBundles = [
        {
          slug: 'docker-slack-ops',
          title: 'Docker & Slack Incident Responder',
          shortDescription: 'Monitors container health, restarts crashed containers, and posts triage reports to Slack.',
          description: 'Autonomous multi-MCP bundle connecting Docker and Slack. Agents query container health, filter exited or restarting containers, execute local restarts, and post formatted triage alerts with log snippets into Slack channels in 1 turn under 800 tokens.',
          category: 'DevOps & Cloud',
          tags: ['docker', 'slack', 'devops', 'incident-response', 'automation'],
          keywords: ['docker', 'slack', 'restart', 'containers', 'alerts'],
          mcps: ['docker', 'slack'],
          tools: ['docker.containers_list', 'docker.container_restart', 'slack.chat_postMessage'],
          systemInstructions: 'You have access to Docker and Slack tools. Use search to find container and messaging methods, and execute to query both in 1 turn.',
          exampleUseCases: ['Inspect container status and filter exited containers', 'Restart exited container and post log snippet to Slack #infra'],
          requiredEnv: ['DOCKER_HOST', 'SLACK_BOT_TOKEN'],
          version: '1.0.0'
        },
        {
          slug: 'stripe-github-slack',
          title: 'Billing Incident Auto-Triage',
          shortDescription: 'Cross-references failed Stripe charges with customer GitHub issues and pushes Slack notifications.',
          description: 'Autonomous financial triage pipeline. Inspects Stripe failed payment attempts, locates customer accounts, searches open GitHub issues, and dispatches actionable billing alerts to Slack channels.',
          category: 'Payments & Finance',
          tags: ['stripe', 'github', 'slack', 'finance', 'triage'],
          keywords: ['stripe', 'github', 'slack', 'billing', 'charges'],
          mcps: ['stripe', 'github', 'slack'],
          tools: ['stripe.charges_list', 'github.issues_create', 'slack.chat_postMessage'],
          systemInstructions: 'You have access to Stripe, GitHub, and Slack tools. Audit failed charges and notify engineering.',
          exampleUseCases: ['Audit recent failed charges and locate matching customer repos', 'Create high-priority GitHub issue and alert #billing on Slack'],
          requiredEnv: ['STRIPE_SECRET_KEY', 'GITHUB_TOKEN', 'SLACK_WEBHOOK_URL'],
          version: '1.1.0'
        },
        {
          slug: 'secops-vault',
          title: 'SecOps Credential Auto-Rotation',
          shortDescription: 'Audits 1Password vaults, updates GitLab CI/CD protected variables, and broadcasts rotation signals.',
          description: 'Zero-trust credential rotation bundle. Discovers aged API keys, updates deployment pipelines, and notifies security audit logs without leaking secrets to LLM context.',
          category: 'Security & Auth',
          tags: ['1password', 'gitlab', 'ably', 'security', 'vaults', 'devsecops'],
          keywords: ['security', '1password', 'secrets', 'rotation', 'vault'],
          mcps: ['1password', 'gitlab'],
          tools: ['1password.vaults_list', '1password.items_search'],
          systemInstructions: 'Manage secrets securely. Never output raw passwords.',
          exampleUseCases: ['Audit credentials older than 90 days', 'Update production deployment keys and log rotation timestamp'],
          requiredEnv: ['OP_SERVICE_ACCOUNT_TOKEN', 'GITLAB_TOKEN'],
          version: '1.0.0'
        }
      ];

      for (const b of seedBundles) {
        const id = `bundle_${b.slug.replace(/-/g, '_')}`;
        await sql`
          INSERT INTO marketplace_bundles (
            id, user_id, slug, title, short_description, description, category, tags,
            search_keywords, mcps, tools, system_instructions, example_use_cases,
            required_env, version, is_public, is_draft, updated_at
          ) VALUES (
            ${id}, 'usr_splice_core', ${b.slug}, ${b.title}, ${b.shortDescription}, ${b.description},
            ${b.category}, ${JSON.stringify(b.tags)}::jsonb, ${JSON.stringify(b.keywords)}::jsonb,
            ${JSON.stringify(b.mcps)}::jsonb, ${JSON.stringify(b.tools)}::jsonb,
            ${b.systemInstructions}, ${JSON.stringify(b.exampleUseCases)}::jsonb,
            ${JSON.stringify(b.requiredEnv)}::jsonb, ${b.version}, true, false, NOW()
          )
          ON CONFLICT (slug) DO NOTHING;
        `;
      }
    }
  } catch (err: any) {
    console.warn('[Splice Neon] Marketplace initial seed error (non-fatal):', err.message);
  }
}


/**
 * Save or update a SpliceBundle in Neon Postgres
 */
export async function saveBundleToDb(bundle: SpliceBundle): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    const id = bundle.name.toLowerCase();
    await sql`
      INSERT INTO splices (
        id, name, title, version, description, base_url, endpoints, type_definitions, metrics, updated_at
      ) VALUES (
        ${id},
        ${bundle.name.toLowerCase()},
        ${bundle.title},
        ${bundle.version || '1.0.0'},
        ${bundle.description || ''},
        ${bundle.baseUrl},
        ${JSON.stringify(bundle.endpoints)},
        ${JSON.stringify(bundle.typeDefinitions || {})},
        ${JSON.stringify(bundle.metrics)},
        NOW()
      )
      ON CONFLICT (name) DO UPDATE SET
        title = EXCLUDED.title,
        version = EXCLUDED.version,
        description = EXCLUDED.description,
        base_url = EXCLUDED.base_url,
        endpoints = EXCLUDED.endpoints,
        type_definitions = EXCLUDED.type_definitions,
        metrics = EXCLUDED.metrics,
        updated_at = NOW();
    `;
    return true;
  } catch (err: any) {
    console.error(`[Splice Neon] Failed to save bundle '${bundle.name}' to DB:`, err.message);
    return false;
  }
}

/**
 * Retrieve a SpliceBundle from Neon Postgres
 */
export async function getBundleFromDb(name: string): Promise<SpliceBundle | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT name, version, title, description, base_url as "baseUrl", endpoints, type_definitions as "typeDefinitions", metrics, created_at as "createdAt"
      FROM splices
      WHERE name = ${name.toLowerCase()}
      LIMIT 1;
    `;

    if (!rows || rows.length === 0) return null;
    const r = rows[0];
    return {
      name: r.name,
      version: r.version,
      title: r.title,
      description: r.description,
      baseUrl: r.baseUrl,
      endpoints: typeof r.endpoints === 'string' ? JSON.parse(r.endpoints) : r.endpoints,
      typeDefinitions: typeof r.typeDefinitions === 'string' ? JSON.parse(r.typeDefinitions) : r.typeDefinitions,
      metrics: typeof r.metrics === 'string' ? JSON.parse(r.metrics) : r.metrics,
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
    } as SpliceBundle;
  } catch (err: any) {
    console.warn(`[Splice Neon] Error reading '${name}' from DB:`, err.message);
    return null;
  }
}

/**
 * List all SpliceBundles from Neon Postgres
 */
export async function listBundlesFromDb(full = false): Promise<SpliceBundle[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = full
      ? await sql`
          SELECT name, version, title, description, base_url as "baseUrl", endpoints, type_definitions as "typeDefinitions", metrics, created_at as "createdAt"
          FROM splices
          ORDER BY name ASC;
        `
      : await sql`
          SELECT name, version, title, description, base_url as "baseUrl", jsonb_array_length(endpoints) as "endpointCount", metrics, created_at as "createdAt"
          FROM splices
          ORDER BY name ASC;
        `;

    return rows.map((r: any) => ({
      name: r.name,
      version: r.version,
      title: r.title,
      description: r.description,
      baseUrl: r.baseUrl,
      endpoints: full
        ? (typeof r.endpoints === 'string' ? JSON.parse(r.endpoints) : r.endpoints)
        : new Array(Number(r.endpointCount) || 0),
      typeDefinitions: full
        ? (typeof r.typeDefinitions === 'string' ? JSON.parse(r.typeDefinitions) : r.typeDefinitions)
        : {},
      metrics: typeof r.metrics === 'string' ? JSON.parse(r.metrics) : r.metrics,
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
    })) as SpliceBundle[];
  } catch (err: any) {
    console.warn('[Splice Neon] Error listing bundles from DB:', err.message);
    return [];
  }
}

/**
 * Seeds Neon Postgres from disk bundles if DB is empty
 */
export async function syncBundlesToDb(): Promise<number> {
  const sql = getDb();
  if (!sql) return 0;

  await initDb();
  let synced = 0;

  try {
    const files = await fs.readdir(BUNDLES_DIR);
    for (const file of files) {
      if (file.endsWith('.json')) {
        const content = await fs.readFile(path.join(BUNDLES_DIR, file), 'utf-8');
        try {
          const bundle = JSON.parse(content) as SpliceBundle;
          const ok = await saveBundleToDb(bundle);
          if (ok) {
            synced++;
            console.log(`[Splice Neon] Synced '${bundle.name}' (${bundle.endpoints.length} endpoints) into Neon DB.`);
          }
        } catch {
          // ignore corrupted json
        }
      }
    }
  } catch (err: any) {
    console.error('[Splice Neon] Sync failed:', err.message);
  }

  return synced;
}

/**
 * Save or update a CommunityMcp in Neon Postgres
 */
export async function saveCommunityMcp(mcp: {
  slug: string;
  title: string;
  description?: string;
  githubUrl?: string;
  installCmd?: string;
  category?: string;
  source?: string;
  stars?: number;
}): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    const id = `comm_${mcp.slug.replace(/[^a-z0-9_-]/gi, '_')}`;
    await sql`
      INSERT INTO community_mcps (
        id, slug, title, description, github_url, install_cmd, category, source, stars, updated_at
      ) VALUES (
        ${id},
        ${mcp.slug},
        ${mcp.title},
        ${mcp.description || ''},
        ${mcp.githubUrl || ''},
        ${mcp.installCmd || ''},
        ${mcp.category || 'General'},
        ${mcp.source || 'mcpmarket'},
        ${mcp.stars || 0},
        NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        github_url = EXCLUDED.github_url,
        install_cmd = EXCLUDED.install_cmd,
        category = EXCLUDED.category,
        stars = EXCLUDED.stars,
        updated_at = NOW();
    `;
    return true;
  } catch (err: any) {
    console.error(`[Splice Neon] Failed to save community MCP '${mcp.slug}':`, err.message);
    return false;
  }
}

/**
 * Save multiple Community MCPs in high-speed batches
 */
export async function saveCommunityMcpsBatch(
  mcps: Array<{
    slug: string;
    title: string;
    description?: string;
    githubUrl?: string;
    installCmd?: string;
    category?: string;
    source?: string;
    stars?: number;
  }>,
  batchSize = 35
): Promise<number> {
  const sql = getDb();
  if (!sql || mcps.length === 0) return 0;

  let totalSaved = 0;

  for (let i = 0; i < mcps.length; i += batchSize) {
    const chunk = mcps.slice(i, i + batchSize);
    const values: string[] = [];
    const params: any[] = [];
    let pIdx = 1;

    for (const m of chunk) {
      const id = `comm_${m.slug.replace(/[^a-z0-9_-]/gi, '_')}`;
      values.push(
        `($${pIdx}, $${pIdx + 1}, $${pIdx + 2}, $${pIdx + 3}, $${pIdx + 4}, $${pIdx + 5}, $${pIdx + 6}, $${pIdx + 7}, $${pIdx + 8}, NOW())`
      );
      params.push(
        id,
        m.slug,
        m.title,
        m.description || '',
        m.githubUrl || '',
        m.installCmd || '',
        m.category || 'General',
        m.source || 'mcpmarket',
        m.stars || 0
      );
      pIdx += 9;
    }

    const queryStr = `
      INSERT INTO community_mcps (
        id, slug, title, description, github_url, install_cmd, category, source, stars, updated_at
      ) VALUES ${values.join(', ')}
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        github_url = EXCLUDED.github_url,
        install_cmd = EXCLUDED.install_cmd,
        category = EXCLUDED.category,
        stars = EXCLUDED.stars,
        updated_at = NOW();
    `;

    try {
      await (sql as any).query(queryStr, params);
      totalSaved += chunk.length;
    } catch (err: any) {
      console.warn(`[Splice Neon] Batch query fallback for chunk:`, err.message);
      for (const m of chunk) {
        if (await saveCommunityMcp(m)) totalSaved++;
      }
    }
  }

  return totalSaved;
}

/**
 * List all Community MCPs from Neon Postgres
 */
export async function listCommunityMcps(): Promise<any[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        id,
        slug,
        title,
        description,
        github_url as "githubUrl",
        install_cmd as "installCmd",
        category,
        source,
        stars,
        created_at as "createdAt"
      FROM community_mcps
      ORDER BY stars DESC, title ASC;
    `;
    return rows;
  } catch (err: any) {
    console.warn('[Splice Neon] Error listing community MCPs from DB:', err.message);
    return [];
  }
}

/**
 * User & CoWork Pipeline Helpers
 */
export interface DbUser {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  provider: 'google' | 'github' | 'email';
  username?: string;
  bio?: string;
  isVerified?: boolean;
  onboarded?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DbUserPreferences {
  userId: string;
  role?: string;
  environments: string[];
  goals: string[];
  categories: string[];
  locale: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DbMarketplaceMcp {
  id: string;
  userId: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  logoUrl?: string;
  websiteUrl?: string;
  githubUrl?: string;
  docsUrl?: string;
  category: string;
  tags: string[];
  searchKeywords: string[];
  transports: string[];
  manifest: any;
  version: string;
  isPublic: boolean;
  isDraft: boolean;
  savesCount: number;
  viewsCount: number;
  ratingAvg: number;
  ratingCount: number;
  publisherName?: string;
  publisherAvatar?: string;
  publisherUsername?: string;
  isVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DbMarketplaceBundle {
  id: string;
  userId: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  logoUrl?: string;
  category: string;
  tags: string[];
  searchKeywords: string[];
  mcps: string[];
  tools: any[];
  systemInstructions?: string;
  exampleUseCases?: string[];
  requiredEnv?: string[];
  version: string;
  changelog?: string;
  forkedFromId?: string;
  forkedFromTitle?: string;
  isPublic: boolean;
  isDraft: boolean;
  savesCount: number;
  viewsCount: number;
  ratingAvg: number;
  ratingCount: number;
  publisherName?: string;
  publisherAvatar?: string;
  publisherUsername?: string;
  isVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DbReview {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'mcp' | 'bundle';
  rating: number;
  review?: string;
  userName?: string;
  userAvatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DbUserActivity {
  id: string;
  userId: string;
  action: string;
  itemType?: string;
  itemId?: string;
  itemTitle?: string;
  details?: Record<string, any>;
  createdAt: string;
}

export interface DbDashboardStats {
  publishedMcpsCount: number;
  publishedBundlesCount: number;
  draftsCount: number;
  totalSavesCount: number;
  totalViewsCount: number;
  averageRating: number;
  recentActivities: DbUserActivity[];
}

export interface DbCoworkPipeline {
  id: string;
  userId: string;
  title: string;
  description?: string;
  strands: string[];
  script: string;
  environment?: Record<string, string>;
  createdAt?: string;
  updatedAt?: string;
}

export async function upsertUser(user: {
  id?: string;
  email: string;
  name: string;
  avatarUrl?: string;
  provider?: string;
  username?: string;
  bio?: string;
}): Promise<DbUser | null> {
  const sql = getDb();
  if (!sql) return null;

  const id = user.id || `usr_${Buffer.from(user.email).toString('hex').slice(0, 16)}`;
  const provider = user.provider || 'email';
  const avatarUrl = user.avatarUrl || '';
  const email = user.email.toLowerCase().trim();
  const rawUsername = user.username || email.split('@')[0].toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const username = rawUsername || `user_${Date.now().toString(36)}`;

  try {
    const rows = await sql`
      INSERT INTO users (id, email, name, avatar_url, provider, username, updated_at)
      VALUES (${id}, ${email}, ${user.name}, ${avatarUrl}, ${provider}, ${username}, NOW())
      ON CONFLICT (email) DO UPDATE SET
        name = EXCLUDED.name,
        avatar_url = COALESCE(NULLIF(EXCLUDED.avatar_url, ''), users.avatar_url),
        provider = EXCLUDED.provider,
        username = COALESCE(users.username, EXCLUDED.username),
        updated_at = NOW()
      RETURNING id, email, name, avatar_url as "avatarUrl", provider, username, bio, is_verified as "isVerified", onboarded, created_at as "createdAt", updated_at as "updatedAt";
    `;
    return rows[0] as DbUser;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert user:', err.message);
    return null;
  }
}

export async function getUserByEmail(email: string): Promise<DbUser | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT id, email, name, avatar_url as "avatarUrl", provider, username, bio, is_verified as "isVerified", onboarded, created_at as "createdAt", updated_at as "updatedAt"
      FROM users
      WHERE email = ${email.toLowerCase().trim()}
      LIMIT 1;
    `;
    return (rows[0] as DbUser) || null;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user by email:', err.message);
    return null;
  }
}

export async function getUserById(id: string): Promise<DbUser | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT id, email, name, avatar_url as "avatarUrl", provider, username, bio, is_verified as "isVerified", onboarded, created_at as "createdAt", updated_at as "updatedAt"
      FROM users
      WHERE id = ${id}
      LIMIT 1;
    `;
    return (rows[0] as DbUser) || null;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user by id:', err.message);
    return null;
  }
}

export async function getUserPipelines(userId: string): Promise<DbCoworkPipeline[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        id,
        user_id as "userId",
        title,
        description,
        strands,
        script,
        environment,
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM user_cowork_pipelines
      WHERE user_id = ${userId}
      ORDER BY updated_at DESC;
    `;

    return rows.map((r: any) => ({
      id: r.id,
      userId: r.userId,
      title: r.title,
      description: r.description,
      strands: Array.isArray(r.strands) ? r.strands : JSON.parse(r.strands || '[]'),
      script: r.script,
      environment: typeof r.environment === 'object' ? r.environment : JSON.parse(r.environment || '{}'),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user pipelines:', err.message);
    return [];
  }
}

export async function upsertPipeline(pipeline: {
  id?: string;
  userId: string;
  title: string;
  description?: string;
  strands: string[];
  script: string;
  environment?: Record<string, string>;
}): Promise<DbCoworkPipeline | null> {
  const sql = getDb();
  if (!sql) return null;

  const id = pipeline.id || `pipe_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;
  const description = pipeline.description || '';
  const strandsJson = JSON.stringify(pipeline.strands || []);
  const envJson = JSON.stringify(pipeline.environment || {});

  try {
    const rows = await sql`
      INSERT INTO user_cowork_pipelines (
        id, user_id, title, description, strands, script, environment, updated_at
      ) VALUES (
        ${id},
        ${pipeline.userId},
        ${pipeline.title},
        ${description},
        ${strandsJson}::jsonb,
        ${pipeline.script},
        ${envJson}::jsonb,
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        strands = EXCLUDED.strands,
        script = EXCLUDED.script,
        environment = EXCLUDED.environment,
        updated_at = NOW()
      RETURNING
        id,
        user_id as "userId",
        title,
        description,
        strands,
        script,
        environment,
        created_at as "createdAt",
        updated_at as "updatedAt";
    `;

    const r = rows[0];
    return {
      id: r.userId ? r.id : id,
      userId: r.userId || pipeline.userId,
      title: r.title || pipeline.title,
      description: r.description || description,
      strands: Array.isArray(r.strands) ? r.strands : JSON.parse(r.strands || '[]'),
      script: r.script || pipeline.script,
      environment: typeof r.environment === 'object' ? r.environment : JSON.parse(r.environment || '{}'),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert pipeline:', err.message);
    return null;
  }
}

export async function deletePipeline(id: string, userId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    await sql`
      DELETE FROM user_cowork_pipelines
      WHERE id = ${id} AND user_id = ${userId};
    `;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to delete pipeline:', err.message);
    return false;
  }
}

/**
 * CoWork Bundles (Dynamic Multi-MCP Agent Specs)
 */
export interface DbCoworkBundle {
  id: string;
  userId: string;
  slug: string;
  title: string;
  userPrompt: string;
  mcps: string[];
  description?: string;
  systemInstructions?: string;
  sampleCapabilities?: string[];
  requiredEnv?: string[];
  isPublic?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export async function upsertCoworkBundle(bundle: {
  id?: string;
  userId: string;
  slug: string;
  title: string;
  userPrompt: string;
  mcps: string[];
  description?: string;
  systemInstructions?: string;
  sampleCapabilities?: string[];
  requiredEnv?: string[];
  isPublic?: boolean;
}): Promise<DbCoworkBundle | null> {
  const sql = getDb();
  if (!sql) return null;

  const id = bundle.id || `bundle_${Date.now().toString(36).slice(-4)}_${Math.random().toString(36).substring(2, 6)}`;
  const mcpsJson = JSON.stringify(bundle.mcps || []);
  const sampleJson = JSON.stringify(bundle.sampleCapabilities || []);
  const envJson = JSON.stringify(bundle.requiredEnv || []);
  const isPublic = bundle.isPublic !== false;

  try {
    const rows = await sql`
      INSERT INTO cowork_bundles (
        id, user_id, slug, title, user_prompt, mcps, description, system_instructions, sample_capabilities, required_env, is_public, updated_at
      ) VALUES (
        ${id},
        ${bundle.userId},
        ${bundle.slug},
        ${bundle.title},
        ${bundle.userPrompt},
        ${mcpsJson}::jsonb,
        ${bundle.description || ''},
        ${bundle.systemInstructions || ''},
        ${sampleJson}::jsonb,
        ${envJson}::jsonb,
        ${isPublic},
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        title = EXCLUDED.title,
        user_prompt = EXCLUDED.user_prompt,
        mcps = EXCLUDED.mcps,
        description = EXCLUDED.description,
        system_instructions = EXCLUDED.system_instructions,
        sample_capabilities = EXCLUDED.sample_capabilities,
        required_env = EXCLUDED.required_env,
        is_public = EXCLUDED.is_public,
        updated_at = NOW()
      RETURNING
        id,
        user_id as "userId",
        slug,
        title,
        user_prompt as "userPrompt",
        mcps,
        description,
        system_instructions as "systemInstructions",
        sample_capabilities as "sampleCapabilities",
        required_env as "requiredEnv",
        is_public as "isPublic",
        created_at as "createdAt",
        updated_at as "updatedAt";
    `;

    const r = rows[0];
    return {
      id: r.id,
      userId: r.userId,
      slug: r.slug,
      title: r.title,
      userPrompt: r.userPrompt,
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      description: r.description,
      systemInstructions: r.systemInstructions,
      sampleCapabilities: Array.isArray(r.sampleCapabilities) ? r.sampleCapabilities : JSON.parse(r.sampleCapabilities || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      isPublic: Boolean(r.isPublic),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert cowork bundle:', err.message);
    return null;
  }
}

export async function getCoworkBundleById(id: string): Promise<DbCoworkBundle | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT
        id,
        user_id as "userId",
        slug,
        title,
        user_prompt as "userPrompt",
        mcps,
        description,
        system_instructions as "systemInstructions",
        sample_capabilities as "sampleCapabilities",
        required_env as "requiredEnv",
        is_public as "isPublic",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM cowork_bundles
      WHERE id = ${id} OR slug = ${id}
      LIMIT 1;
    `;

    if (!rows || rows.length === 0) return null;
    const r = rows[0];
    return {
      id: r.id,
      userId: r.userId,
      slug: r.slug,
      title: r.title,
      userPrompt: r.userPrompt,
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      description: r.description,
      systemInstructions: r.systemInstructions,
      sampleCapabilities: Array.isArray(r.sampleCapabilities) ? r.sampleCapabilities : JSON.parse(r.sampleCapabilities || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      isPublic: Boolean(r.isPublic),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    };
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get cowork bundle by id:', err.message);
    return null;
  }
}

export async function getUserCoworkBundles(userId: string): Promise<DbCoworkBundle[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        id,
        user_id as "userId",
        slug,
        title,
        user_prompt as "userPrompt",
        mcps,
        description,
        system_instructions as "systemInstructions",
        sample_capabilities as "sampleCapabilities",
        required_env as "requiredEnv",
        is_public as "isPublic",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM cowork_bundles
      WHERE user_id = ${userId}
      ORDER BY updated_at DESC;
    `;

    return rows.map((r: any) => ({
      id: r.id,
      userId: r.userId,
      slug: r.slug,
      title: r.title,
      userPrompt: r.userPrompt,
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      description: r.description,
      systemInstructions: r.systemInstructions,
      sampleCapabilities: Array.isArray(r.sampleCapabilities) ? r.sampleCapabilities : JSON.parse(r.sampleCapabilities || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      isPublic: Boolean(r.isPublic),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user cowork bundles:', err.message);
    return [];
  }
}

export async function deleteCoworkBundle(id: string, userId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    await sql`
      DELETE FROM cowork_bundles
      WHERE id = ${id} AND user_id = ${userId};
    `;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to delete cowork bundle:', err.message);
    return false;
  }
}

/* =========================================================================
   USER PROFILE & ONBOARDING PREFERENCES
   ========================================================================= */

export async function getUserProfile(idOrUsername: string): Promise<DbUser | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT id, email, name, avatar_url as "avatarUrl", provider, username, bio, is_verified as "isVerified", onboarded, created_at as "createdAt", updated_at as "updatedAt"
      FROM users
      WHERE id = ${idOrUsername} OR username = ${idOrUsername.toLowerCase()}
      LIMIT 1;
    `;
    return (rows[0] as DbUser) || null;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user profile:', err.message);
    return null;
  }
}

export async function updateUserProfile(
  userId: string,
  data: { name?: string; username?: string; bio?: string; avatarUrl?: string }
): Promise<DbUser | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const cleanUsername = data.username ? data.username.toLowerCase().replace(/[^a-z0-9_-]/g, '') : undefined;
    const rows = await sql`
      UPDATE users SET
        name = COALESCE(${data.name}, name),
        username = COALESCE(${cleanUsername}, username),
        bio = COALESCE(${data.bio}, bio),
        avatar_url = COALESCE(${data.avatarUrl}, avatar_url),
        updated_at = NOW()
      WHERE id = ${userId}
      RETURNING id, email, name, avatar_url as "avatarUrl", provider, username, bio, is_verified as "isVerified", onboarded, created_at as "createdAt", updated_at as "updatedAt";
    `;
    return (rows[0] as DbUser) || null;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to update user profile:', err.message);
    return null;
  }
}

export async function getUserPreferences(userId: string): Promise<DbUserPreferences | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT
        user_id as "userId",
        role,
        environments,
        goals,
        categories,
        locale,
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM user_preferences
      WHERE user_id = ${userId}
      LIMIT 1;
    `;
    if (!rows || rows.length === 0) return null;
    const r = rows[0];
    return {
      userId: r.userId,
      role: r.role || '',
      environments: Array.isArray(r.environments) ? r.environments : JSON.parse(r.environments || '[]'),
      goals: Array.isArray(r.goals) ? r.goals : JSON.parse(r.goals || '[]'),
      categories: Array.isArray(r.categories) ? r.categories : JSON.parse(r.categories || '[]'),
      locale: r.locale || 'en',
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : undefined,
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : undefined,
    };
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user preferences:', err.message);
    return null;
  }
}

export async function upsertUserPreferences(
  userId: string,
  prefs: { role?: string; environments?: string[]; goals?: string[]; categories?: string[]; locale?: string }
): Promise<DbUserPreferences | null> {
  const sql = getDb();
  if (!sql) return null;

  const envsJson = JSON.stringify(prefs.environments || []);
  const goalsJson = JSON.stringify(prefs.goals || []);
  const catsJson = JSON.stringify(prefs.categories || []);
  const locale = prefs.locale || 'en';

  try {
    const rows = await sql`
      INSERT INTO user_preferences (user_id, role, environments, goals, categories, locale, updated_at)
      VALUES (${userId}, ${prefs.role || ''}, ${envsJson}::jsonb, ${goalsJson}::jsonb, ${catsJson}::jsonb, ${locale}, NOW())
      ON CONFLICT (user_id) DO UPDATE SET
        role = COALESCE(NULLIF(EXCLUDED.role, ''), user_preferences.role),
        environments = EXCLUDED.environments,
        goals = EXCLUDED.goals,
        categories = EXCLUDED.categories,
        locale = EXCLUDED.locale,
        updated_at = NOW()
      RETURNING
        user_id as "userId",
        role,
        environments,
        goals,
        categories,
        locale,
        created_at as "createdAt",
        updated_at as "updatedAt";
    `;

    // Also mark user as onboarded
    await sql`
      UPDATE users SET onboarded = true, updated_at = NOW() WHERE id = ${userId};
    `;

    const r = rows[0];
    return {
      userId: r.userId,
      role: r.role,
      environments: Array.isArray(r.environments) ? r.environments : JSON.parse(r.environments || '[]'),
      goals: Array.isArray(r.goals) ? r.goals : JSON.parse(r.goals || '[]'),
      categories: Array.isArray(r.categories) ? r.categories : JSON.parse(r.categories || '[]'),
      locale: r.locale,
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : undefined,
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : undefined,
    };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert user preferences:', err.message);
    return null;
  }
}

export async function setUserOnboarded(userId: string, onboarded: boolean): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    await sql`UPDATE users SET onboarded = ${onboarded}, updated_at = NOW() WHERE id = ${userId};`;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to set user onboarded state:', err.message);
    return false;
  }
}

/* =========================================================================
   MARKETPLACE MCPS (CRUD, Search & Versioning)
   ========================================================================= */

/**
 * Resolve a slug that is safe to write for the given owner.
 * - A slug already owned by this user is reused (idempotent updates, no duplicates).
 * - A slug owned by somebody else is suffixed so one publisher can never
 *   overwrite another publisher's record.
 */
async function claimUniqueSlug(
  sql: any,
  table: 'marketplace_mcps' | 'marketplace_bundles',
  baseSlug: string,
  userId: string
): Promise<{ slug: string; owned: boolean; existingId?: string }> {
  const clean = baseSlug.toLowerCase().trim();

  for (let attempt = 0; attempt < 50; attempt++) {
    const candidate = attempt === 0 ? clean : `${clean}-${attempt + 1}`;

    // The table name is a closed literal union, never user input.
    const rows =
      table === 'marketplace_mcps'
        ? await sql`SELECT id, user_id FROM marketplace_mcps WHERE slug = ${candidate} LIMIT 1;`
        : await sql`SELECT id, user_id FROM marketplace_bundles WHERE slug = ${candidate} LIMIT 1;`;

    if (!rows || rows.length === 0) return { slug: candidate, owned: false };
    if (rows[0].user_id === userId) {
      return { slug: candidate, owned: true, existingId: rows[0].id };
    }
  }

  return { slug: `${clean}-${Date.now().toString(36)}`, owned: false };
}

export async function upsertMarketplaceMcp(mcp: Partial<DbMarketplaceMcp>): Promise<DbMarketplaceMcp | null> {
  const sql = getDb();
  if (!sql || !mcp.userId || !mcp.name || !mcp.slug) return null;

  const tagsJson = JSON.stringify(mcp.tags || []);
  const keywordsJson = JSON.stringify(mcp.searchKeywords || []);
  const transportsJson = JSON.stringify(mcp.transports || ['stdio']);
  const manifestJson = JSON.stringify(mcp.manifest || {});
  const isPublic = mcp.isPublic !== false;
  const isDraft = Boolean(mcp.isDraft);
  const version = mcp.version || '1.0.0';

  try {
    const { slug: finalSlug, owned, existingId } = await claimUniqueSlug(
      sql,
      'marketplace_mcps',
      mcp.slug,
      mcp.userId
    );

    const id = owned && existingId ? existingId : `mcp_${randomBytes(8).toString('hex')}`;

    const rows = await sql`
      INSERT INTO marketplace_mcps (
        id, user_id, slug, name, short_description, description, logo_url, website_url, github_url, docs_url,
        category, tags, search_keywords, transports, manifest, version, is_public, is_draft, updated_at
      ) VALUES (
        ${id}, ${mcp.userId}, ${finalSlug}, ${mcp.name}, ${mcp.shortDescription || ''},
        ${mcp.description || ''}, ${mcp.logoUrl || ''}, ${mcp.websiteUrl || ''}, ${mcp.githubUrl || ''},
        ${mcp.docsUrl || ''}, ${mcp.category || 'Developer Tools'}, ${tagsJson}::jsonb, ${keywordsJson}::jsonb,
        ${transportsJson}::jsonb, ${manifestJson}::jsonb, ${version}, ${isPublic}, ${isDraft}, NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name,
        short_description = EXCLUDED.short_description,
        description = EXCLUDED.description,
        logo_url = EXCLUDED.logo_url,
        website_url = EXCLUDED.website_url,
        github_url = EXCLUDED.github_url,
        docs_url = EXCLUDED.docs_url,
        category = EXCLUDED.category,
        tags = EXCLUDED.tags,
        search_keywords = EXCLUDED.search_keywords,
        transports = EXCLUDED.transports,
        manifest = EXCLUDED.manifest,
        version = EXCLUDED.version,
        is_public = EXCLUDED.is_public,
        is_draft = EXCLUDED.is_draft,
        updated_at = NOW()
      WHERE marketplace_mcps.user_id = EXCLUDED.user_id
      RETURNING
        id, user_id as "userId", slug, name, short_description as "shortDescription",
        description, logo_url as "logoUrl", website_url as "websiteUrl", github_url as "githubUrl",
        docs_url as "docsUrl", category, tags, search_keywords as "searchKeywords",
        transports, manifest, version, is_public as "isPublic", is_draft as "isDraft",
        saves_count as "savesCount", views_count as "viewsCount", rating_avg as "ratingAvg",
        rating_count as "ratingCount", created_at as "createdAt", updated_at as "updatedAt";
    `;

    if (!rows || rows.length === 0) {
      // Another publisher claimed the slug between lookup and insert.
      console.warn(`[Splice Neon] Slug "${finalSlug}" was claimed concurrently; retrying with a unique slug.`);
      return upsertMarketplaceMcp({ ...mcp, id: undefined, slug: `${finalSlug}-${Date.now().toString(36).slice(-4)}` });
    }

    const stored = rows[0] as any;

    // Record a version snapshot only when this version has not been stored yet.
    const versionId = `mcpver_${stored.id}_${version}`.replace(/[^A-Za-z0-9_.-]/g, '_');
    await sql`
      INSERT INTO marketplace_mcp_versions (id, mcp_id, version, changelog, manifest)
      VALUES (${versionId}, ${stored.id}, ${version}, ${owned ? `Updated to v${version}` : 'Initial publish'}, ${manifestJson}::jsonb)
      ON CONFLICT (id) DO NOTHING;
    `;

    return {
      ...stored,
      tags: Array.isArray(stored.tags) ? stored.tags : JSON.parse(stored.tags || '[]'),
      searchKeywords: Array.isArray(stored.searchKeywords) ? stored.searchKeywords : JSON.parse(stored.searchKeywords || '[]'),
      transports: Array.isArray(stored.transports) ? stored.transports : JSON.parse(stored.transports || '[]'),
      manifest: typeof stored.manifest === 'object' ? stored.manifest : JSON.parse(stored.manifest || '{}'),
      ratingAvg: Number(stored.ratingAvg || 0),
      ratingCount: Number(stored.ratingCount || 0),
      savesCount: Number(stored.savesCount || 0),
      viewsCount: Number(stored.viewsCount || 0),
      createdAt: stored.createdAt ? new Date(stored.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: stored.updatedAt ? new Date(stored.updatedAt).toISOString() : new Date().toISOString(),
    } as DbMarketplaceMcp;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert marketplace mcp:', err.message);
    return null;
  }
}

export async function getMarketplaceMcpByIdOrSlug(idOrSlug: string): Promise<DbMarketplaceMcp | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT
        m.id, m.user_id as "userId", m.slug, m.name, m.short_description as "shortDescription",
        m.description, m.logo_url as "logoUrl", m.website_url as "websiteUrl", m.github_url as "githubUrl",
        m.docs_url as "docsUrl", m.category, m.tags, m.search_keywords as "searchKeywords",
        m.transports, m.manifest, m.version, m.is_public as "isPublic", m.is_draft as "isDraft",
        m.saves_count as "savesCount", m.views_count as "viewsCount", m.rating_avg as "ratingAvg",
        m.rating_count as "ratingCount", m.created_at as "createdAt", m.updated_at as "updatedAt",
        u.name as "publisherName", u.avatar_url as "publisherAvatar", u.username as "publisherUsername",
        u.is_verified as "isVerified"
      FROM marketplace_mcps m
      JOIN users u ON m.user_id = u.id
      WHERE m.id = ${idOrSlug} OR m.slug = ${idOrSlug.toLowerCase()}
      LIMIT 1;
    `;

    if (!rows || rows.length === 0) return null;
    const r = rows[0] as any;
    return {
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      transports: Array.isArray(r.transports) ? r.transports : JSON.parse(r.transports || '[]'),
      manifest: typeof r.manifest === 'object' ? r.manifest : JSON.parse(r.manifest || '{}'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      isVerified: Boolean(r.isVerified),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    } as DbMarketplaceMcp;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get marketplace mcp:', err.message);
    return null;
  }
}

export async function listMarketplaceMcps(options?: {
  category?: string;
  tag?: string;
  search?: string;
  sort?: 'popularity' | 'rating' | 'newest' | 'trending';
  limit?: number;
  offset?: number;
  isPublicOnly?: boolean;
}): Promise<DbMarketplaceMcp[]> {
  const sql = getDb();
  if (!sql) return [];

  const limit = options?.limit || 48;
  const offset = options?.offset || 0;
  const sort = options?.sort || 'popularity';
  const isPublicOnly = options?.isPublicOnly !== false;
  const cat = options?.category && options.category !== 'All' ? options.category : null;
  const q = options?.search ? `%${options.search.toLowerCase().trim()}%` : null;

  try {
    const rows = await sql`
      SELECT
        m.id, m.user_id as "userId", m.slug, m.name, m.short_description as "shortDescription",
        m.description, m.logo_url as "logoUrl", m.website_url as "websiteUrl", m.github_url as "githubUrl",
        m.docs_url as "docsUrl", m.category, m.tags, m.search_keywords as "searchKeywords",
        m.transports, m.manifest, m.version, m.is_public as "isPublic", m.is_draft as "isDraft",
        m.saves_count as "savesCount", m.views_count as "viewsCount", m.rating_avg as "ratingAvg",
        m.rating_count as "ratingCount", m.created_at as "createdAt", m.updated_at as "updatedAt",
        u.name as "publisherName", u.avatar_url as "publisherAvatar", u.username as "publisherUsername",
        u.is_verified as "isVerified"
      FROM marketplace_mcps m
      JOIN users u ON m.user_id = u.id
      WHERE (${isPublicOnly} = false OR (m.is_public = true AND m.is_draft = false))
        AND (${cat}::text IS NULL OR m.category = ${cat})
        AND (${q}::text IS NULL OR (
          LOWER(m.name) LIKE ${q}
          OR LOWER(m.slug) LIKE ${q}
          OR LOWER(m.short_description) LIKE ${q}
          OR LOWER(m.description) LIKE ${q}
          OR m.tags::text ILIKE ${q}
          OR m.search_keywords::text ILIKE ${q}
        ))
      ORDER BY
        CASE WHEN ${sort} = 'rating' THEN m.rating_avg END DESC NULLS LAST,
        CASE WHEN ${sort} = 'newest' THEN m.created_at END DESC NULLS LAST,
        CASE WHEN ${sort} = 'trending' THEN (m.saves_count * 3 + m.views_count * 0.1 + m.rating_count * 2) END DESC NULLS LAST,
        m.saves_count DESC, m.views_count DESC, m.created_at DESC
      LIMIT ${limit} OFFSET ${offset};
    `;

    return rows.map((r: any) => ({
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      transports: Array.isArray(r.transports) ? r.transports : JSON.parse(r.transports || '[]'),
      manifest: typeof r.manifest === 'object' ? r.manifest : JSON.parse(r.manifest || '{}'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      isVerified: Boolean(r.isVerified),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to list marketplace mcps:', err.message);
    return [];
  }
}

export async function getUserMarketplaceMcps(userId: string, includeDrafts: boolean = true): Promise<DbMarketplaceMcp[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        m.id, m.user_id as "userId", m.slug, m.name, m.short_description as "shortDescription",
        m.description, m.logo_url as "logoUrl", m.website_url as "websiteUrl", m.github_url as "githubUrl",
        m.docs_url as "docsUrl", m.category, m.tags, m.search_keywords as "searchKeywords",
        m.transports, m.manifest, m.version, m.is_public as "isPublic", m.is_draft as "isDraft",
        m.saves_count as "savesCount", m.views_count as "viewsCount", m.rating_avg as "ratingAvg",
        m.rating_count as "ratingCount", m.created_at as "createdAt", m.updated_at as "updatedAt"
      FROM marketplace_mcps m
      WHERE m.user_id = ${userId}
        AND (${includeDrafts} = true OR m.is_draft = false)
      ORDER BY m.updated_at DESC;
    `;

    return rows.map((r: any) => ({
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      transports: Array.isArray(r.transports) ? r.transports : JSON.parse(r.transports || '[]'),
      manifest: typeof r.manifest === 'object' ? r.manifest : JSON.parse(r.manifest || '{}'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user marketplace mcps:', err.message);
    return [];
  }
}

export async function deleteMarketplaceMcp(id: string, userId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    await sql`DELETE FROM marketplace_mcps WHERE id = ${id} AND user_id = ${userId};`;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to delete marketplace mcp:', err.message);
    return false;
  }
}

export async function incrementMcpViews(id: string): Promise<void> {
  const sql = getDb();
  if (!sql) return;
  try {
    await sql`UPDATE marketplace_mcps SET views_count = views_count + 1 WHERE id = ${id} OR slug = ${id};`;
  } catch {}
}

/* =========================================================================
   MARKETPLACE BUNDLES (CRUD, Forking & Versioning)
   ========================================================================= */

export async function upsertMarketplaceBundle(bundle: Partial<DbMarketplaceBundle>): Promise<DbMarketplaceBundle | null> {
  const sql = getDb();
  if (!sql || !bundle.userId || !bundle.title || !bundle.slug) return null;

  const tagsJson = JSON.stringify(bundle.tags || []);
  const keywordsJson = JSON.stringify(bundle.searchKeywords || []);
  const mcpsJson = JSON.stringify(bundle.mcps || []);
  const toolsJson = JSON.stringify(bundle.tools || []);
  const examplesJson = JSON.stringify(bundle.exampleUseCases || []);
  const envJson = JSON.stringify(bundle.requiredEnv || []);
  const isPublic = bundle.isPublic !== false;
  const isDraft = Boolean(bundle.isDraft);
  const version = bundle.version || '1.0.0';

  try {
    const { slug: finalSlug, owned, existingId } = await claimUniqueSlug(
      sql,
      'marketplace_bundles',
      bundle.slug,
      bundle.userId
    );

    const id = owned && existingId ? existingId : `bnd_${randomBytes(8).toString('hex')}`;

    const rows = await sql`
      INSERT INTO marketplace_bundles (
        id, user_id, slug, title, short_description, description, logo_url, category, tags,
        search_keywords, mcps, tools, system_instructions, example_use_cases, required_env,
        version, changelog, forked_from_id, is_public, is_draft, updated_at
      ) VALUES (
        ${id}, ${bundle.userId}, ${finalSlug}, ${bundle.title},
        ${bundle.shortDescription || ''}, ${bundle.description || ''}, ${bundle.logoUrl || ''},
        ${bundle.category || 'Developer Tools'}, ${tagsJson}::jsonb, ${keywordsJson}::jsonb,
        ${mcpsJson}::jsonb, ${toolsJson}::jsonb, ${bundle.systemInstructions || ''},
        ${examplesJson}::jsonb, ${envJson}::jsonb, ${version}, ${bundle.changelog || 'Initial release'},
        ${bundle.forkedFromId || null}, ${isPublic}, ${isDraft}, NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        short_description = EXCLUDED.short_description,
        description = EXCLUDED.description,
        logo_url = EXCLUDED.logo_url,
        category = EXCLUDED.category,
        tags = EXCLUDED.tags,
        search_keywords = EXCLUDED.search_keywords,
        mcps = EXCLUDED.mcps,
        tools = EXCLUDED.tools,
        system_instructions = EXCLUDED.system_instructions,
        example_use_cases = EXCLUDED.example_use_cases,
        required_env = EXCLUDED.required_env,
        version = EXCLUDED.version,
        changelog = EXCLUDED.changelog,
        forked_from_id = COALESCE(EXCLUDED.forked_from_id, marketplace_bundles.forked_from_id),
        is_public = EXCLUDED.is_public,
        is_draft = EXCLUDED.is_draft,
        updated_at = NOW()
      WHERE marketplace_bundles.user_id = EXCLUDED.user_id
      RETURNING
        id, user_id as "userId", slug, title, short_description as "shortDescription",
        description, logo_url as "logoUrl", category, tags, search_keywords as "searchKeywords",
        mcps, tools, system_instructions as "systemInstructions", example_use_cases as "exampleUseCases",
        required_env as "requiredEnv", version, changelog, forked_from_id as "forkedFromId",
        is_public as "isPublic", is_draft as "isDraft", saves_count as "savesCount",
        views_count as "viewsCount", rating_avg as "ratingAvg", rating_count as "ratingCount",
        created_at as "createdAt", updated_at as "updatedAt";
    `;

    if (!rows || rows.length === 0) {
      console.warn(`[Splice Neon] Bundle slug "${finalSlug}" was claimed concurrently; retrying with a unique slug.`);
      return upsertMarketplaceBundle({
        ...bundle,
        id: undefined,
        slug: `${finalSlug}-${Date.now().toString(36).slice(-4)}`,
      });
    }

    const stored = rows[0] as any;

    const versionId = `bndver_${stored.id}_${version}`.replace(/[^A-Za-z0-9_.-]/g, '_');
    await sql`
      INSERT INTO marketplace_bundle_versions (id, bundle_id, version, changelog, bundle_snapshot)
      VALUES (
        ${versionId},
        ${stored.id},
        ${version},
        ${bundle.changelog || (owned ? `Updated to v${version}` : 'Initial release')},
        ${JSON.stringify(stored)}::jsonb
      )
      ON CONFLICT (id) DO NOTHING;
    `;

    return {
      ...stored,
      tags: Array.isArray(stored.tags) ? stored.tags : JSON.parse(stored.tags || '[]'),
      searchKeywords: Array.isArray(stored.searchKeywords) ? stored.searchKeywords : JSON.parse(stored.searchKeywords || '[]'),
      mcps: Array.isArray(stored.mcps) ? stored.mcps : JSON.parse(stored.mcps || '[]'),
      tools: Array.isArray(stored.tools) ? stored.tools : JSON.parse(stored.tools || '[]'),
      exampleUseCases: Array.isArray(stored.exampleUseCases) ? stored.exampleUseCases : JSON.parse(stored.exampleUseCases || '[]'),
      requiredEnv: Array.isArray(stored.requiredEnv) ? stored.requiredEnv : JSON.parse(stored.requiredEnv || '[]'),
      ratingAvg: Number(stored.ratingAvg || 0),
      ratingCount: Number(stored.ratingCount || 0),
      savesCount: Number(stored.savesCount || 0),
      viewsCount: Number(stored.viewsCount || 0),
      createdAt: stored.createdAt ? new Date(stored.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: stored.updatedAt ? new Date(stored.updatedAt).toISOString() : new Date().toISOString(),
    } as DbMarketplaceBundle;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to upsert marketplace bundle:', err.message);
    return null;
  }
}

export async function getMarketplaceBundleByIdOrSlug(idOrSlug: string): Promise<DbMarketplaceBundle | null> {
  const sql = getDb();
  if (!sql) return null;

  try {
    const rows = await sql`
      SELECT
        b.id, b.user_id as "userId", b.slug, b.title, b.short_description as "shortDescription",
        b.description, b.logo_url as "logoUrl", b.category, b.tags, b.search_keywords as "searchKeywords",
        b.mcps, b.tools, b.system_instructions as "systemInstructions", b.example_use_cases as "exampleUseCases",
        b.required_env as "requiredEnv", b.version, b.changelog, b.forked_from_id as "forkedFromId",
        b.is_public as "isPublic", b.is_draft as "isDraft", b.saves_count as "savesCount",
        b.views_count as "viewsCount", b.rating_avg as "ratingAvg", b.rating_count as "ratingCount",
        b.created_at as "createdAt", b.updated_at as "updatedAt",
        u.name as "publisherName", u.avatar_url as "publisherAvatar", u.username as "publisherUsername",
        u.is_verified as "isVerified",
        orig.title as "forkedFromTitle"
      FROM marketplace_bundles b
      JOIN users u ON b.user_id = u.id
      LEFT JOIN marketplace_bundles orig ON b.forked_from_id = orig.id
      WHERE b.id = ${idOrSlug} OR b.slug = ${idOrSlug.toLowerCase()}
      LIMIT 1;
    `;

    if (!rows || rows.length === 0) return null;
    const r = rows[0] as any;
    return {
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      tools: Array.isArray(r.tools) ? r.tools : JSON.parse(r.tools || '[]'),
      exampleUseCases: Array.isArray(r.exampleUseCases) ? r.exampleUseCases : JSON.parse(r.exampleUseCases || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      isVerified: Boolean(r.isVerified),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    } as DbMarketplaceBundle;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get marketplace bundle:', err.message);
    return null;
  }
}

export async function listMarketplaceBundles(options?: {
  category?: string;
  tag?: string;
  search?: string;
  sort?: 'popularity' | 'rating' | 'newest' | 'trending';
  limit?: number;
  offset?: number;
  isPublicOnly?: boolean;
}): Promise<DbMarketplaceBundle[]> {
  const sql = getDb();
  if (!sql) return [];

  const limit = options?.limit || 48;
  const offset = options?.offset || 0;
  const sort = options?.sort || 'popularity';
  const isPublicOnly = options?.isPublicOnly !== false;
  const cat = options?.category && options.category !== 'All' ? options.category : null;
  const q = options?.search ? `%${options.search.toLowerCase().trim()}%` : null;

  try {
    const rows = await sql`
      SELECT
        b.id, b.user_id as "userId", b.slug, b.title, b.short_description as "shortDescription",
        b.description, b.logo_url as "logoUrl", b.category, b.tags, b.search_keywords as "searchKeywords",
        b.mcps, b.tools, b.system_instructions as "systemInstructions", b.example_use_cases as "exampleUseCases",
        b.required_env as "requiredEnv", b.version, b.changelog, b.forked_from_id as "forkedFromId",
        b.is_public as "isPublic", b.is_draft as "isDraft", b.saves_count as "savesCount",
        b.views_count as "viewsCount", b.rating_avg as "ratingAvg", b.rating_count as "ratingCount",
        b.created_at as "createdAt", b.updated_at as "updatedAt",
        u.name as "publisherName", u.avatar_url as "publisherAvatar", u.username as "publisherUsername",
        u.is_verified as "isVerified"
      FROM marketplace_bundles b
      JOIN users u ON b.user_id = u.id
      WHERE (${isPublicOnly} = false OR (b.is_public = true AND b.is_draft = false))
        AND (${cat}::text IS NULL OR b.category = ${cat})
        AND (${q}::text IS NULL OR (
          LOWER(b.title) LIKE ${q}
          OR LOWER(b.slug) LIKE ${q}
          OR LOWER(b.short_description) LIKE ${q}
          OR LOWER(b.description) LIKE ${q}
          OR b.tags::text ILIKE ${q}
          OR b.search_keywords::text ILIKE ${q}
          OR b.mcps::text ILIKE ${q}
        ))
      ORDER BY
        CASE WHEN ${sort} = 'rating' THEN b.rating_avg END DESC NULLS LAST,
        CASE WHEN ${sort} = 'newest' THEN b.created_at END DESC NULLS LAST,
        CASE WHEN ${sort} = 'trending' THEN (b.saves_count * 3 + b.views_count * 0.1 + b.rating_count * 2) END DESC NULLS LAST,
        b.saves_count DESC, b.views_count DESC, b.created_at DESC
      LIMIT ${limit} OFFSET ${offset};
    `;

    return rows.map((r: any) => ({
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      tools: Array.isArray(r.tools) ? r.tools : JSON.parse(r.tools || '[]'),
      exampleUseCases: Array.isArray(r.exampleUseCases) ? r.exampleUseCases : JSON.parse(r.exampleUseCases || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      isVerified: Boolean(r.isVerified),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to list marketplace bundles:', err.message);
    return [];
  }
}

export async function listMarketplaceSitemapEntries(): Promise<{
  bundles: Array<{ id: string; slug: string; updatedAt: string }>;
  mcps: Array<{ slug: string; updatedAt: string }>;
}> {
  const sql = getDb();
  if (!sql) return { bundles: [], mcps: [] };

  try {
    const [bundleRows, mcpRows] = await Promise.all([
      sql`
        SELECT id, slug, updated_at as "updatedAt"
        FROM marketplace_bundles
        WHERE is_public = true AND is_draft = false
        ORDER BY updated_at DESC NULLS LAST
        LIMIT 2000;
      `,
      sql`
        SELECT slug, updated_at as "updatedAt"
        FROM marketplace_mcps
        WHERE is_public = true AND is_draft = false AND slug IS NOT NULL AND slug <> ''
        ORDER BY updated_at DESC NULLS LAST
        LIMIT 5000;
      `,
    ]);

    return {
      bundles: (bundleRows as any[]).map((b) => ({
        id: String(b.id),
        slug: String(b.slug || b.id),
        updatedAt: b.updatedAt ? new Date(b.updatedAt).toISOString() : new Date().toISOString(),
      })),
      mcps: (mcpRows as any[]).map((m) => ({
        slug: String(m.slug),
        updatedAt: m.updatedAt ? new Date(m.updatedAt).toISOString() : new Date().toISOString(),
      })),
    };
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to list marketplace sitemap entries:', err.message);
    return { bundles: [], mcps: [] };
  }
}

export async function getUserMarketplaceBundles(userId: string, includeDrafts: boolean = true): Promise<DbMarketplaceBundle[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        b.id, b.user_id as "userId", b.slug, b.title, b.short_description as "shortDescription",
        b.description, b.logo_url as "logoUrl", b.category, b.tags, b.search_keywords as "searchKeywords",
        b.mcps, b.tools, b.system_instructions as "systemInstructions", b.example_use_cases as "exampleUseCases",
        b.required_env as "requiredEnv", b.version, b.changelog, b.forked_from_id as "forkedFromId",
        b.is_public as "isPublic", b.is_draft as "isDraft", b.saves_count as "savesCount",
        b.views_count as "viewsCount", b.rating_avg as "ratingAvg", b.rating_count as "ratingCount",
        b.created_at as "createdAt", b.updated_at as "updatedAt"
      FROM marketplace_bundles b
      WHERE b.user_id = ${userId}
        AND (${includeDrafts} = true OR b.is_draft = false)
      ORDER BY b.updated_at DESC;
    `;

    return rows.map((r: any) => ({
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : JSON.parse(r.tags || '[]'),
      searchKeywords: Array.isArray(r.searchKeywords) ? r.searchKeywords : JSON.parse(r.searchKeywords || '[]'),
      mcps: Array.isArray(r.mcps) ? r.mcps : JSON.parse(r.mcps || '[]'),
      tools: Array.isArray(r.tools) ? r.tools : JSON.parse(r.tools || '[]'),
      exampleUseCases: Array.isArray(r.exampleUseCases) ? r.exampleUseCases : JSON.parse(r.exampleUseCases || '[]'),
      requiredEnv: Array.isArray(r.requiredEnv) ? r.requiredEnv : JSON.parse(r.requiredEnv || '[]'),
      ratingAvg: Number(r.ratingAvg || 0),
      ratingCount: Number(r.ratingCount || 0),
      savesCount: Number(r.savesCount || 0),
      viewsCount: Number(r.viewsCount || 0),
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
    }));
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user marketplace bundles:', err.message);
    return [];
  }
}

export async function deleteMarketplaceBundle(id: string, userId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    await sql`DELETE FROM marketplace_bundles WHERE id = ${id} AND user_id = ${userId};`;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to delete marketplace bundle:', err.message);
    return false;
  }
}

export async function forkMarketplaceBundle(bundleId: string, newUserId: string): Promise<DbMarketplaceBundle | null> {
  const source = await getMarketplaceBundleByIdOrSlug(bundleId);
  if (!source) return null;

  const newSlug = `${source.slug}-fork-${Date.now().toString(36).slice(-4)}`;
  const newTitle = `${source.title} (Remix)`;

  return upsertMarketplaceBundle({
    userId: newUserId,
    slug: newSlug,
    title: newTitle,
    shortDescription: `Forked from @${source.publisherUsername || 'author'}/${source.slug}. ${source.shortDescription}`,
    description: source.description,
    logoUrl: source.logoUrl,
    category: source.category,
    tags: [...source.tags, 'remix'],
    searchKeywords: source.searchKeywords,
    mcps: source.mcps,
    tools: source.tools,
    systemInstructions: source.systemInstructions,
    exampleUseCases: source.exampleUseCases,
    requiredEnv: source.requiredEnv,
    version: '1.0.0',
    changelog: `Forked from ${source.title} (v${source.version})`,
    forkedFromId: source.id,
    isPublic: true,
    isDraft: false,
  });
}

export async function incrementBundleViews(id: string): Promise<void> {
  const sql = getDb();
  if (!sql) return;
  try {
    await sql`UPDATE marketplace_bundles SET views_count = views_count + 1 WHERE id = ${id} OR slug = ${id};`;
  } catch {}
}

/* =========================================================================
   SAVED ITEMS LIBRARY
   ========================================================================= */

export async function toggleSaveItem(
  userId: string,
  itemType: 'mcp' | 'bundle',
  itemId: string
): Promise<{ saved: boolean; totalCount: number }> {
  const sql = getDb();
  if (!sql) return { saved: false, totalCount: 0 };

  try {
    // Check if already saved
    const existing = await sql`
      SELECT id FROM saved_items WHERE user_id = ${userId} AND item_type = ${itemType} AND item_id = ${itemId} LIMIT 1;
    `;

    let saved = false;
    if (existing && existing.length > 0) {
      await sql`DELETE FROM saved_items WHERE user_id = ${userId} AND item_type = ${itemType} AND item_id = ${itemId};`;
      if (itemType === 'mcp') {
        await sql`UPDATE marketplace_mcps SET saves_count = GREATEST(0, saves_count - 1) WHERE id = ${itemId} OR slug = ${itemId};`;
      } else {
        await sql`UPDATE marketplace_bundles SET saves_count = GREATEST(0, saves_count - 1) WHERE id = ${itemId} OR slug = ${itemId};`;
      }
      saved = false;
    } else {
      const id = `save_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      await sql`
        INSERT INTO saved_items (id, user_id, item_type, item_id)
        VALUES (${id}, ${userId}, ${itemType}, ${itemId});
      `;
      if (itemType === 'mcp') {
        await sql`UPDATE marketplace_mcps SET saves_count = saves_count + 1 WHERE id = ${itemId} OR slug = ${itemId};`;
      } else {
        await sql`UPDATE marketplace_bundles SET saves_count = saves_count + 1 WHERE id = ${itemId} OR slug = ${itemId};`;
      }
      saved = true;
    }

    // Get current count
    const countRow = itemType === 'mcp'
      ? await sql`SELECT saves_count FROM marketplace_mcps WHERE id = ${itemId} OR slug = ${itemId} LIMIT 1;`
      : await sql`SELECT saves_count FROM marketplace_bundles WHERE id = ${itemId} OR slug = ${itemId} LIMIT 1;`;

    const totalCount = countRow && countRow[0] ? Number(countRow[0].saves_count) : 0;
    return { saved, totalCount };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to toggle save item:', err.message);
    return { saved: false, totalCount: 0 };
  }
}

export async function isItemSaved(userId: string, itemType: 'mcp' | 'bundle', itemId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    const rows = await sql`
      SELECT 1 FROM saved_items WHERE user_id = ${userId} AND item_type = ${itemType} AND item_id = ${itemId} LIMIT 1;
    `;
    return Boolean(rows && rows.length > 0);
  } catch {
    return false;
  }
}

export async function getUserSavedItems(userId: string, itemType?: 'mcp' | 'bundle'): Promise<any[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const items: any[] = [];

    if (!itemType || itemType === 'mcp') {
      const mcps = await sql`
        SELECT
          s.id as "saveId", s.created_at as "savedAt", 'mcp' as "itemType",
          m.id, m.slug, m.name, m.short_description as "shortDescription",
          m.category, m.tags, m.version, m.rating_avg as "ratingAvg", m.rating_count as "ratingCount",
          m.saves_count as "savesCount", u.name as "publisherName", u.username as "publisherUsername",
          u.is_verified as "isVerified"
        FROM saved_items s
        JOIN marketplace_mcps m ON s.item_id = m.id OR s.item_id = m.slug
        JOIN users u ON m.user_id = u.id
        WHERE s.user_id = ${userId} AND s.item_type = 'mcp'
        ORDER BY s.created_at DESC;
      `;
      items.push(...mcps);
    }

    if (!itemType || itemType === 'bundle') {
      const bundles = await sql`
        SELECT
          s.id as "saveId", s.created_at as "savedAt", 'bundle' as "itemType",
          b.id, b.slug, b.title, b.short_description as "shortDescription",
          b.category, b.tags, b.mcps, b.version, b.rating_avg as "ratingAvg", b.rating_count as "ratingCount",
          b.saves_count as "savesCount", u.name as "publisherName", u.username as "publisherUsername",
          u.is_verified as "isVerified"
        FROM saved_items s
        JOIN marketplace_bundles b ON s.item_id = b.id OR s.item_id = b.slug
        JOIN users u ON b.user_id = u.id
        WHERE s.user_id = ${userId} AND s.item_type = 'bundle'
        ORDER BY s.created_at DESC;
      `;
      items.push(...bundles);
    }

    return items;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user saved items:', err.message);
    return [];
  }
}

/* =========================================================================
   REVIEWS & RATINGS (1–5 Stars with Anti-Spam Safeguards)
   ========================================================================= */

export async function addOrUpdateReview(
  userId: string,
  itemType: 'mcp' | 'bundle',
  itemId: string,
  rating: number,
  review?: string
): Promise<DbReview | null> {
  const sql = getDb();
  if (!sql) return null;

  const validRating = Math.max(1, Math.min(5, Math.round(rating)));
  const reviewText = (review || '').trim().slice(0, 1000); // 1000 chars max
  const id = `rev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  try {
    if (itemType === 'mcp') {
      // Resolve MCP id
      const mcpRow = await sql`SELECT id FROM marketplace_mcps WHERE id = ${itemId} OR slug = ${itemId} LIMIT 1;`;
      if (!mcpRow || mcpRow.length === 0) return null;
      const actualId = mcpRow[0].id;

      await sql`
        INSERT INTO mcp_reviews (id, user_id, mcp_id, rating, review, updated_at)
        VALUES (${id}, ${userId}, ${actualId}, ${validRating}, ${reviewText}, NOW())
        ON CONFLICT (user_id, mcp_id) DO UPDATE SET
          rating = EXCLUDED.rating,
          review = EXCLUDED.review,
          updated_at = NOW();
      `;

      // Recalculate average rating
      const stats = await sql`
        SELECT COUNT(*)::int as count, AVG(rating)::numeric(3,2) as avg
        FROM mcp_reviews WHERE mcp_id = ${actualId};
      `;
      const avg = Number(stats[0]?.avg || 0);
      const count = Number(stats[0]?.count || 0);
      await sql`UPDATE marketplace_mcps SET rating_avg = ${avg}, rating_count = ${count} WHERE id = ${actualId};`;
    } else {
      // Resolve Bundle id
      const bundleRow = await sql`SELECT id FROM marketplace_bundles WHERE id = ${itemId} OR slug = ${itemId} LIMIT 1;`;
      if (!bundleRow || bundleRow.length === 0) return null;
      const actualId = bundleRow[0].id;

      await sql`
        INSERT INTO bundle_reviews (id, user_id, bundle_id, rating, review, updated_at)
        VALUES (${id}, ${userId}, ${actualId}, ${validRating}, ${reviewText}, NOW())
        ON CONFLICT (user_id, bundle_id) DO UPDATE SET
          rating = EXCLUDED.rating,
          review = EXCLUDED.review,
          updated_at = NOW();
      `;

      // Recalculate average rating
      const stats = await sql`
        SELECT COUNT(*)::int as count, AVG(rating)::numeric(3,2) as avg
        FROM bundle_reviews WHERE bundle_id = ${actualId};
      `;
      const avg = Number(stats[0]?.avg || 0);
      const count = Number(stats[0]?.count || 0);
      await sql`UPDATE marketplace_bundles SET rating_avg = ${avg}, rating_count = ${count} WHERE id = ${actualId};`;
    }

    return {
      id,
      userId,
      itemId,
      itemType,
      rating: validRating,
      review: reviewText,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to add review:', err.message);
    return null;
  }
}

export async function getItemReviews(itemType: 'mcp' | 'bundle', itemId: string): Promise<DbReview[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    if (itemType === 'mcp') {
      const rows = await sql`
        SELECT
          r.id, r.user_id as "userId", r.mcp_id as "itemId", 'mcp' as "itemType",
          r.rating, r.review, r.created_at as "createdAt", r.updated_at as "updatedAt",
          u.name as "userName", u.avatar_url as "userAvatar"
        FROM mcp_reviews r
        JOIN marketplace_mcps m ON r.mcp_id = m.id
        JOIN users u ON r.user_id = u.id
        WHERE m.id = ${itemId} OR m.slug = ${itemId}
        ORDER BY r.created_at DESC;
      `;
      return rows.map((r: any) => ({
        ...r,
        createdAt: new Date(r.createdAt).toISOString(),
        updatedAt: new Date(r.updatedAt).toISOString(),
      }));
    } else {
      const rows = await sql`
        SELECT
          r.id, r.user_id as "userId", r.bundle_id as "itemId", 'bundle' as "itemType",
          r.rating, r.review, r.created_at as "createdAt", r.updated_at as "updatedAt",
          u.name as "userName", u.avatar_url as "userAvatar"
        FROM bundle_reviews r
        JOIN marketplace_bundles b ON r.bundle_id = b.id
        JOIN users u ON r.user_id = u.id
        WHERE b.id = ${itemId} OR b.slug = ${itemId}
        ORDER BY r.created_at DESC;
      `;
      return rows.map((r: any) => ({
        ...r,
        createdAt: new Date(r.createdAt).toISOString(),
        updatedAt: new Date(r.updatedAt).toISOString(),
      }));
    }
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get reviews:', err.message);
    return [];
  }
}

export async function deleteReview(userId: string, itemType: 'mcp' | 'bundle', itemId: string): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  try {
    if (itemType === 'mcp') {
      await sql`
        DELETE FROM mcp_reviews r
        USING marketplace_mcps m
        WHERE r.mcp_id = m.id AND r.user_id = ${userId} AND (m.id = ${itemId} OR m.slug = ${itemId});
      `;
    } else {
      await sql`
        DELETE FROM bundle_reviews r
        USING marketplace_bundles b
        WHERE r.bundle_id = b.id AND r.user_id = ${userId} AND (b.id = ${itemId} OR b.slug = ${itemId});
      `;
    }
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to delete review:', err.message);
    return false;
  }
}

export async function getUserReviews(userId: string): Promise<DbReview[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const mcpReviews = await sql`
      SELECT
        r.id, r.user_id as "userId", r.mcp_id as "itemId", 'mcp' as "itemType",
        r.rating, r.review, r.created_at as "createdAt", r.updated_at as "updatedAt",
        m.name as "itemTitle", m.slug as "itemSlug"
      FROM mcp_reviews r
      JOIN marketplace_mcps m ON r.mcp_id = m.id
      WHERE r.user_id = ${userId}
      ORDER BY r.created_at DESC;
    `;

    const bundleReviews = await sql`
      SELECT
        r.id, r.user_id as "userId", r.bundle_id as "itemId", 'bundle' as "itemType",
        r.rating, r.review, r.created_at as "createdAt", r.updated_at as "updatedAt",
        b.title as "itemTitle", b.slug as "itemSlug"
      FROM bundle_reviews r
      JOIN marketplace_bundles b ON r.bundle_id = b.id
      WHERE r.user_id = ${userId}
      ORDER BY r.created_at DESC;
    `;

    return [...mcpReviews, ...bundleReviews] as unknown as DbReview[];
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to get user reviews:', err.message);
    return [];
  }
}

/* =========================================================================
   USER ACTIVITY & REPORTS
   ========================================================================= */

export async function logUserActivity(
  userId: string,
  action: string,
  itemType?: string,
  itemId?: string,
  itemTitle?: string,
  details?: any
): Promise<void> {
  const sql = getDb();
  if (!sql) return;

  const id = `act_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  try {
    await sql`
      INSERT INTO user_activities (id, user_id, action, item_type, item_id, item_title, details)
      VALUES (${id}, ${userId}, ${action}, ${itemType || null}, ${itemId || null}, ${itemTitle || null}, ${JSON.stringify(details || {})}::jsonb);
    `;
  } catch (err: any) {
    console.warn('[Splice Neon] Failed to log user activity:', err.message);
  }
}

export async function getUserActivities(userId: string, limit: number = 20): Promise<DbUserActivity[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT
        id, user_id as "userId", action, item_type as "itemType", item_id as "itemId",
        item_title as "itemTitle", details, created_at as "createdAt"
      FROM user_activities
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
      LIMIT ${limit};
    `;
    return rows.map((r: any) => ({
      ...r,
      details: typeof r.details === 'object' ? r.details : JSON.parse(r.details || '{}'),
      createdAt: new Date(r.createdAt).toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function createMarketplaceReport(
  userId: string,
  itemType: 'mcp' | 'bundle',
  itemId: string,
  reason: string,
  details?: string
): Promise<boolean> {
  const sql = getDb();
  if (!sql) return false;

  const id = `rep_${Date.now().toString(36)}`;
  try {
    await sql`
      INSERT INTO marketplace_reports (id, user_id, item_type, item_id, reason, details)
      VALUES (${id}, ${userId}, ${itemType}, ${itemId}, ${reason}, ${details || ''});
    `;
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to create report:', err.message);
    return false;
  }
}

/* =========================================================================
   DASHBOARD STATISTICS AGGREGATION
   ========================================================================= */

export async function getUserDashboardStats(userId: string): Promise<DbDashboardStats> {
  const sql = getDb();
  const empty: DbDashboardStats = {
    publishedMcpsCount: 0,
    publishedBundlesCount: 0,
    draftsCount: 0,
    totalSavesCount: 0,
    totalViewsCount: 0,
    averageRating: 0,
    recentActivities: [],
  };
  if (!sql) return empty;

  try {
    const [mcpStats, bundleStats, draftMcps, draftBundles, activities] = await Promise.all([
      sql`
        SELECT
          COUNT(*)::int as count,
          COALESCE(SUM(saves_count), 0)::int as saves,
          COALESCE(SUM(views_count), 0)::int as views,
          COALESCE(AVG(NULLIF(rating_avg, 0)), 0)::numeric(3,2) as avg_rating
        FROM marketplace_mcps
        WHERE user_id = ${userId} AND is_draft = false;
      `,
      sql`
        SELECT
          COUNT(*)::int as count,
          COALESCE(SUM(saves_count), 0)::int as saves,
          COALESCE(SUM(views_count), 0)::int as views,
          COALESCE(AVG(NULLIF(rating_avg, 0)), 0)::numeric(3,2) as avg_rating
        FROM marketplace_bundles
        WHERE user_id = ${userId} AND is_draft = false;
      `,
      sql`SELECT COUNT(*)::int as count FROM marketplace_mcps WHERE user_id = ${userId} AND is_draft = true;`,
      sql`SELECT COUNT(*)::int as count FROM marketplace_bundles WHERE user_id = ${userId} AND is_draft = true;`,
      getUserActivities(userId, 8),
    ]);

    const mcpCount = mcpStats[0]?.count || 0;
    const bundleCount = bundleStats[0]?.count || 0;
    const totalSaves = (mcpStats[0]?.saves || 0) + (bundleStats[0]?.saves || 0);
    const totalViews = (mcpStats[0]?.views || 0) + (bundleStats[0]?.views || 0);
    const drafts = (draftMcps[0]?.count || 0) + (draftBundles[0]?.count || 0);

    let avgRating = 0;
    const mcpAvg = Number(mcpStats[0]?.avg_rating || 0);
    const bndAvg = Number(bundleStats[0]?.avg_rating || 0);
    if (mcpAvg > 0 && bndAvg > 0) avgRating = Number(((mcpAvg + bndAvg) / 2).toFixed(2));
    else avgRating = mcpAvg || bndAvg || 0;

    return {
      publishedMcpsCount: mcpCount,
      publishedBundlesCount: bundleCount,
      draftsCount: drafts,
      totalSavesCount: totalSaves,
      totalViewsCount: totalViews,
      averageRating: avgRating,
      recentActivities: activities,
    };
  } catch (err: any) {
    console.error('[Splice Neon] Failed to calculate dashboard stats:', err.message);
    return empty;
  }
}





