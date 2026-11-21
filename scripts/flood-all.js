import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const spliceTarget = process.argv[2] || '120';
const communityTarget = process.argv[3] || '800';

function runScript(scriptPath, args) {
  return new Promise((resolve, reject) => {
    console.log(`\n▶ Starting: ${path.basename(scriptPath)} ${args.join(' ')}`);
    const child = spawn(process.execPath, ['--env-file=.env', scriptPath, ...args], {
      stdio: 'inherit',
      cwd: path.resolve(__dirname, '..'),
    });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${path.basename(scriptPath)} exited with code ${code}`));
    });
  });
}

async function main() {
  console.log('\n====================================================================');
  console.log(`🌊 Splice Full-Store Flooding Engine (Neon Lakebase Postgres)`);
  console.log(`🎯 Targets: ${spliceTarget} Thin Splices (OpenAPI) + ${communityTarget} Community MCPs`);
  console.log('====================================================================\n');

  try {
    // 1. Flood OpenAPI Thin Splices
    await runScript(path.join(__dirname, 'flood-store.js'), [spliceTarget]);

    // 2. Scrape & Ingest Community MCPs (Awesome MCP Servers + Core)
    await runScript(path.join(__dirname, 'flood-awesome-mcps.js'), [communityTarget]);

    console.log('\n====================================================================');
    console.log('🎉 Full Store Flooding Complete! All MCPs synced to Neon Postgres.');
    console.log('Check live health: curl http://localhost:3000/api/health | jq .catalog');
    console.log('====================================================================\n');
  } catch (err) {
    console.error('\n❌ Flooding process failed:', err.message);
    process.exit(1);
  }
}

main();

