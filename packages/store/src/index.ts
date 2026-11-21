import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpliceBundle } from '@postpipe/splice-core';
import { getBundleFromDb, listBundlesFromDb } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../../bundles');

export * from './crawler.js';
export * from './seed.js';
export * from './db.js';

export async function getSpliceBundle(name: string): Promise<SpliceBundle | null> {
  // 1. Try Neon Postgres first
  try {
    const dbBundle = await getBundleFromDb(name);
    if (dbBundle) return dbBundle;
  } catch {
    // fallback to disk
  }

  // 2. Fallback to local files
  const filePath = path.join(BUNDLES_DIR, `${name.toLowerCase()}.json`);
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as SpliceBundle;
  } catch {
    return null;
  }
}

export async function listSpliceBundles(): Promise<SpliceBundle[]> {
  // 1. Try Neon Postgres first
  try {
    const dbBundles = await listBundlesFromDb();
    if (dbBundles && dbBundles.length > 0) return dbBundles;
  } catch {
    // fallback to disk
  }

  // 2. Fallback to local files
  try {
    const files = await fs.readdir(BUNDLES_DIR);
    const bundles: SpliceBundle[] = [];
    for (const file of files) {
      if (file.endsWith('.json')) {
        const content = await fs.readFile(path.join(BUNDLES_DIR, file), 'utf-8');
        try {
          bundles.push(JSON.parse(content));
        } catch {
          // ignore corrupted files
        }
      }
    }
    return bundles;
  } catch {
    return [];
  }
}
