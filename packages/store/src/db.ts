import { neon } from '@neondatabase/serverless';
import { SpliceBundle } from '@postpipe/splice-core';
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

    console.log('✅ [Splice Neon] Database tables initialized successfully.');
    return true;
  } catch (err: any) {
    console.error('[Splice Neon] Failed to initialize database tables:', err.message);
    return false;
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
      await sql.query(queryStr, params);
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


