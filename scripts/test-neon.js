import { initDb, syncBundlesToDb, getBundleFromDb, listBundlesFromDb, getDb } from '../packages/store/dist/index.js';

async function run() {
  console.log('\n======================================================');
  console.log('🐘 Testing Splice on Neon Lakebase Postgres');
  console.log('======================================================\n');

  // 1. Verify connection
  const sql = getDb();
  if (!sql) {
    console.error('❌ DATABASE_URL is not set!');
    process.exit(1);
  }

  const ping = await sql`SELECT NOW() as now, current_database() as db, version() as ver`;
  console.log('1. Connection Verified:');
  console.log(`   Database: ${ping[0].db}`);
  console.log(`   Timestamp: ${ping[0].now}`);
  console.log(`   Engine: ${ping[0].ver.split(' on ')[0]}`);

  // 2. Initialize schema using direct/unpooled connection
  console.log('\n2. Initializing Database Schema (Table: splices)...');
  const initOk = await initDb();
  if (!initOk) {
    console.error('❌ Failed to initialize schema');
    process.exit(1);
  }

  // 3. Sync bundles to Neon Postgres
  console.log('\n3. Syncing Seeded Bundles to Neon Postgres...');
  const count = await syncBundlesToDb();
  console.log(`   Successfully synced ${count} bundles to Neon!`);

  // 4. Test reading from Neon Postgres
  console.log('\n4. Verifying Data Retrieval from Neon Postgres...');
  const bundles = await listBundlesFromDb();
  console.log(`   Total Bundles in Neon DB: ${bundles.length}`);
  for (const b of bundles) {
    console.log(`   • ${b.name.padEnd(10)}: ${b.endpoints.length.toString().padStart(3)} endpoints (${b.metrics.reductionPercent}% token savings)`);
  }

  // 5. Query a specific bundle (GitHub)
  const github = await getBundleFromDb('github');
  if (github && github.endpoints.length > 800) {
    console.log(`\n✅ End-to-End Verification Passed: GitHub bundle retrieved with ${github.endpoints.length} endpoints directly from Neon Postgres!`);
  } else {
    console.error('❌ Failed to retrieve GitHub bundle from Neon');
    process.exit(1);
  }

  console.log('\n======================================================\n');
}

run().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});

