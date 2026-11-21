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
export async function listBundlesFromDb(): Promise<SpliceBundle[]> {
  const sql = getDb();
  if (!sql) return [];

  try {
    const rows = await sql`
      SELECT name, version, title, description, base_url as "baseUrl", endpoints, type_definitions as "typeDefinitions", metrics, created_at as "createdAt"
      FROM splices
      ORDER BY name ASC;
    `;

    return rows.map((r: any) => ({
      name: r.name,
      version: r.version,
      title: r.title,
      description: r.description,
      baseUrl: r.baseUrl,
      endpoints: typeof r.endpoints === 'string' ? JSON.parse(r.endpoints) : r.endpoints,
      typeDefinitions: typeof r.typeDefinitions === 'string' ? JSON.parse(r.typeDefinitions) : r.typeDefinitions,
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

