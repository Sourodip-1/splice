/**
 * One-off data migration.
 *
 * The marketplace was originally populated by seed scripts that wrote
 * fabricated engagement counters (saves/views/ratings) onto every curated
 * record. Those numbers were never real usage, they made new publisher
 * submissions invisible in the default popularity sort, and they presented
 * mock data as actual marketplace activity.
 *
 * This resets the fabricated counters on the seeded catalogue records
 * (owner: usr_splice_core). Real publisher records are never touched, and
 * real usage counters accumulated from now on are preserved.
 *
 * Run with: node --env-file=.env scripts/reset-fabricated-marketplace-stats.mjs
 */
import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is required.');
  process.exit(1);
}

const sql = neon(databaseUrl);
const SEED_OWNER = 'usr_splice_core';

const before = await sql.query(
  `SELECT COUNT(*)::int AS c FROM marketplace_mcps WHERE user_id = $1 AND (saves_count > 0 OR views_count > 0 OR rating_count > 0)`,
  [SEED_OWNER]
);

const mcpRows = await sql.query(
  `UPDATE marketplace_mcps
      SET saves_count = 0,
          views_count = 0,
          rating_avg = 0,
          rating_count = 0
    WHERE user_id = $1
      AND (saves_count > 0 OR views_count > 0 OR rating_count > 0)
    RETURNING id`,
  [SEED_OWNER]
);

const bundleRows = await sql.query(
  `UPDATE marketplace_bundles
      SET saves_count = 0,
          views_count = 0,
          rating_avg = 0,
          rating_count = 0
    WHERE user_id = $1
      AND (saves_count > 0 OR views_count > 0 OR rating_count > 0)
    RETURNING id`,
  [SEED_OWNER]
);

const publishers = await sql.query(
  `SELECT user_id, COUNT(*)::int AS c FROM marketplace_mcps GROUP BY user_id ORDER BY c DESC`
);

console.log('mcps with fabricated counters before:', before[0]?.c ?? 0);
console.log('marketplace_mcps reset:', mcpRows.length);
console.log('marketplace_bundles reset:', bundleRows.length);
console.log('owners:', JSON.stringify(publishers));
