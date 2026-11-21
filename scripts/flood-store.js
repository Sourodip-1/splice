import { compileToSplice } from '../packages/core/dist/index.js';
import { saveBundleToDb, initDb, getDb } from '../packages/store/dist/index.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../packages/bundles');

// Popular developer brands to prioritize
const TARGET_KEYWORDS = [
  'spotify.com',
  'digitalocean.com',
  'gitlab.com',
  'sendgrid.com',
  'pagerduty.com',
  'box.com',
  'dropbox.com',
  'datadog.com',
  'fastly.com',
  'asana.com',
  'bitbucket.org',
  'auth0.com',
  'netlify.com',
  'airtable.com',
  'hubspot.com',
  'mailchimp.com',
  'adyen.com',
  '1password.com',
  'ably.io',
  'algolia.com',
  'postman.com',
  'twilio.com',
  'zoom.us',
  'vimeo.com',
  'intercom.io',
  'square.com',
  'coinbase.com',
  'docker.com',
  'cloudflare.com',
  'shopify.com',
];

async function floodStore(limit = 40) {
  console.log('\n======================================================');
  console.log(`🌊 Splice Store Flooding Engine — Target: ${limit} APIs`);
  console.log('======================================================\n');

  // Ensure DB initialized
  await initDb();
  await fs.mkdir(BUNDLES_DIR, { recursive: true });

  console.log('📡 Fetching catalog index from APIs.guru (2,500+ specs)...');
  const catalogRes = await fetch('https://api.apis.guru/v2/list.json');
  if (!catalogRes.ok) {
    throw new Error(`Failed to fetch APIs.guru catalog: HTTP ${catalogRes.status}`);
  }
  const catalog = await catalogRes.json();
  console.log(`✅ Loaded catalog with ${Object.keys(catalog).length} available APIs.\n`);

  // Filter prioritized targets
  const candidates = [];
  const visitedBrands = new Set();

  for (const [key, val] of Object.entries(catalog)) {
    for (const kw of TARGET_KEYWORDS) {
      if (key.includes(kw) && !visitedBrands.has(kw)) {
        visitedBrands.add(kw);
        const pref = val.preferred || Object.keys(val.versions)[0];
        const v = val.versions[pref];
        const specUrl = v.swaggerUrl || v.swaggerYamlUrl;
        if (specUrl) {
          candidates.push({
            slug: kw.split('.')[0].replace(/[^a-z0-9]/g, '-'),
            title: v.info?.title || kw,
            url: specUrl,
          });
        }
        break;
      }
    }
  }

  // Also include extra general APIs from catalog until limit is reached
  for (const [key, val] of Object.entries(catalog)) {
    if (candidates.length >= limit) break;
    const pref = val.preferred || Object.keys(val.versions)[0];
    const v = val.versions[pref];
    const specUrl = v.swaggerUrl || v.swaggerYamlUrl;
    const cleanSlug = key.split(':')[0].replace(/[^a-z0-9]/gi, '-').toLowerCase();

    if (specUrl && !candidates.some(c => c.slug === cleanSlug)) {
      candidates.push({
        slug: cleanSlug,
        title: v.info?.title || cleanSlug,
        url: specUrl,
      });
    }
  }

  console.log(`🎯 Queued ${candidates.length} target APIs for ingestion into Neon Postgres.\n`);

  let successCount = 0;
  let failCount = 0;

  // Process concurrently in chunks of 4
  const CHUNK_SIZE = 4;
  for (let i = 0; i < candidates.length; i += CHUNK_SIZE) {
    const chunk = candidates.slice(i, i + CHUNK_SIZE);

    await Promise.all(
      chunk.map(async (target, idx) => {
        const itemNum = i + idx + 1;
        try {
          const res = await fetch(target.url, { signal: AbortSignal.timeout(18000) });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const rawText = await res.text();

          // Compile into lean Splice bundle
          const bundle = compileToSplice(rawText, target.slug);
          if (bundle.endpoints.length === 0) throw new Error('No endpoints found in spec');

          // Save to Neon Postgres
          const savedToDb = await saveBundleToDb(bundle);

          // Save to local bundles cache
          await fs.writeFile(
            path.join(BUNDLES_DIR, `${bundle.name}.json`),
            JSON.stringify(bundle, null, 2),
            'utf-8'
          );

          successCount++;
          console.log(
            `[${itemNum}/${candidates.length}] ✅ Ingested '${bundle.name}' (${bundle.endpoints.length} endpoints, ${bundle.metrics.reductionPercent}% saved) -> Neon DB`
          );
        } catch (err) {
          failCount++;
          console.warn(`[${itemNum}/${candidates.length}] ⚠️  Skipped '${target.slug}': ${err.message}`);
        }
      })
    );
  }

  console.log('\n======================================================');
  console.log(`🎉 Ingestion Complete!`);
  console.log(`   ✅ Successfully Ingested & Saved to Neon: ${successCount}`);
  console.log(`   ⚠️  Failed/Skipped: ${failCount}`);
  console.log('======================================================\n');
}

const targetLimit = parseInt(process.argv[2] || '35', 10);
floodStore(targetLimit).catch(err => {
  console.error('Fatal flooding error:', err);
  process.exit(1);
});

