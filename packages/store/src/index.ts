import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpliceBundle } from '@postpipe/splice-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../../bundles');

export * from './crawler.js';
export * from './seed.js';

export async function getSpliceBundle(name: string): Promise<SpliceBundle | null> {
  const filePath = path.join(BUNDLES_DIR, `${name.toLowerCase()}.json`);
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as SpliceBundle;
  } catch {
    return null;
  }
}

export async function listSpliceBundles(): Promise<SpliceBundle[]> {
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

