import { initDb, saveCommunityMcpsBatch, listCommunityMcps } from '../packages/store/dist/index.js';

const CATEGORY_MAP = {
  'databases': 'Database',
  'database': 'Database',
  'browser automation': 'Browser Automation',
  'cloud platforms': 'DevOps & Cloud',
  'command line': 'Developer Tools',
  'developer tools': 'Developer Tools',
  'code execution': 'Developer Tools',
  'coding agents': 'Developer Tools',
  'search & data extraction': 'Search',
  'search': 'Search',
  'knowledge & memory': 'AI & Memory',
  'conversational ai': 'AI & Memory',
  'workplace & productivity': 'Productivity',
  'productivity': 'Productivity',
  'finance & fintech': 'Finance & Fintech',
  'security': 'Security',
  'communication': 'Communication',
  'aggregators': 'Aggregators',
  'data platforms': 'Database',
  'file systems': 'Developer Tools',
  'api tools': 'Developer Tools',
  'monitoring': 'DevOps & Cloud',
  'social media': 'Communication',
  'e-commerce': 'Productivity',
  'multimedia process': 'Developer Tools',
  'os automation': 'Developer Tools',
};

function normalizeCategory(raw) {
  const low = raw.toLowerCase().trim();
  for (const [key, val] of Object.entries(CATEGORY_MAP)) {
    if (low.includes(key)) return val;
  }
  return raw.length > 25 ? 'Developer Tools' : raw;
}

export async function scrapeAndFloodAwesomeMcps(limit = 500) {
  console.log('\n================================================================');
  console.log(`🌊 Flooding Store with Community MCPs (punkpeye/awesome-mcp-servers)`);
  console.log(`🎯 Target Ingestion Count: ${limit === Infinity ? 'ALL' : limit}`);
  console.log('================================================================\n');

  await initDb();

  console.log('📡 Fetching master catalog from GitHub (punkpeye/awesome-mcp-servers)...');
  const res = await fetch('https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md', {
    headers: { 'User-Agent': 'SpliceBot/1.0' },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch awesome-mcp-servers: HTTP ${res.status}`);
  }

  const md = await res.text();
  const lines = md.split('\n');

  let currentCategory = 'Developer Tools';
  const candidateServers = [];
  const seenSlugs = new Set();

  for (const line of lines) {
    const h3Match = line.match(/^###\s+(?:<[^>]+>|[^\w\s])*\s*(?:<a\s+[^>]+><\/a>)?\s*(.+)$/i);
    if (h3Match) {
      let rawCat = h3Match[1].replace(/<[^>]+>/g, '').trim();
      rawCat = rawCat.replace(/^[\s\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]+/u, '').trim();
      if (rawCat && !rawCat.includes('Table of Contents')) {
        currentCategory = normalizeCategory(rawCat);
      }
    }

    const itemMatch = line.match(/^-\s+\[([^\]]+)\]\((https:\/\/github\.com\/[^\)]+)\)(.*)$/);
    if (itemMatch) {
      let [_, name, ghUrl, rest] = itemMatch;

      // Clean description
      let desc = rest.replace(/\[!\[[^\]]*\]\([^)]+\)\]\([^)]+\)/g, '');
      desc = desc.replace(/!\[[^\]]*\]\([^)]+\)/g, '');
      desc = desc.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
      desc = desc.replace(/^[\s\uFE0E\uFE0F\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}—–-]+/u, '').trim();
      desc = desc.replace(/^[\s—–-]+/, '').trim();
      desc = desc.replace(/\s*[—–-]\s*$/, '').trim();

      const parts = ghUrl.replace('https://github.com/', '').split('/');
      const owner = parts[0];
      const repo = parts[1]?.split('#')[0]?.split('?')[0];

      if (owner && repo && desc.length >= 8) {
        const slug = (repo.toLowerCase().includes('mcp') ? repo : repo + '-mcp').toLowerCase().replace(/[^a-z0-9_-]/g, '-');
        if (!seenSlugs.has(slug)) {
          seenSlugs.add(slug);

          let title = name.replace(/^[\s\uFE0E\uFE0F\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}—–-]+/u, '').trim();
          if (title.includes('/')) {
            const tParts = title.split('/');
            title = tParts[1].replace(/[-_]/g, ' ').replace(/\bmcp\b/gi, 'MCP').replace(/\bserver\b/gi, 'Server');
            title = title.replace(/\b\w/g, l => l.toUpperCase());
          }

          const isPython = rest.includes('🐍') || desc.toLowerCase().includes('python') || desc.toLowerCase().includes('pip');
          const installCmd = isPython ? `uvx ${repo.toLowerCase()}` : `npx -y ${repo.toLowerCase()}`;

          candidateServers.push({
            slug,
            title,
            description: desc,
            githubUrl: ghUrl,
            category: currentCategory,
            installCmd,
            source: 'awesome-mcp-servers',
          });

          if (candidateServers.length >= limit) {
            break;
          }
        }
      }
    }
  }

  console.log(`✅ Extracted ${candidateServers.length} clean community MCP server definitions.`);
  console.log('⚡ Ingesting into Neon Lakebase Postgres in parallel batches...');

  const startMs = Date.now();
  const savedCount = await saveCommunityMcpsBatch(candidateServers, 35);
  const durationSec = ((Date.now() - startMs) / 1000).toFixed(2);

  console.log('\n================================================================');
  console.log(`🎉 Ingestion Complete! Successfully ingested ${savedCount} servers in ${durationSec}s.`);
  console.log('================================================================\n');

  return savedCount;
}

const target = process.argv[2] === 'all' ? Infinity : parseInt(process.argv[2] || '400', 10);
scrapeAndFloodAwesomeMcps(target).catch(console.error);

