import { initDb, saveCommunityMcp } from '../packages/store/dist/index.js';

// Top curated high-demand community MCP servers from awesome-mcp-servers & mcpmarket
const CURATED_COMMUNITY_SERVERS = [
  {
    slug: 'mcp-server-postgres',
    title: 'PostgreSQL MCP Server',
    description: 'Read-only and full SQL query access to PostgreSQL databases with schema inspection and table discovery.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/postgres',
    installCmd: 'npx -y @modelcontextprotocol/server-postgres postgresql://localhost/mydb',
    category: 'Database',
  },
  {
    slug: 'mcp-server-sqlite',
    title: 'SQLite MCP Server',
    description: 'Query and manipulate local SQLite database files directly from Claude Desktop or Cursor.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite',
    installCmd: 'npx -y @modelcontextprotocol/server-sqlite /path/to/db.sqlite',
    category: 'Database',
  },
  {
    slug: 'mcp-server-filesystem',
    title: 'Local Filesystem MCP Server',
    description: 'Secure, sandboxed local file reading, editing, and directory listing for LLM agents.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem',
    installCmd: 'npx -y @modelcontextprotocol/server-filesystem /allowed/path',
    category: 'Development',
  },
  {
    slug: 'mcp-server-git',
    title: 'Git Version Control MCP Server',
    description: 'Perform git status, diff, log, commit, and branch operations directly via natural language.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/git',
    installCmd: 'uvx mcp-server-git --repository /path/to/repo',
    category: 'Development',
  },
  {
    slug: 'playwright-mcp',
    title: 'Playwright Browser Automation',
    description: 'Interact with web pages through accessibility trees, automated clicks, form fills, and screenshot captures.',
    githubUrl: 'https://github.com/microsoft/playwright-mcp',
    installCmd: 'npx -y @executeautomation/playwright-mcp-server',
    category: 'Browser Automation',
  },
  {
    slug: 'mcp-server-brave-search',
    title: 'Brave Search MCP Server',
    description: 'Real-time web search and local POI queries powered by the privacy-preserving Brave Search API.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search',
    installCmd: 'npx -y @modelcontextprotocol/server-brave-search',
    category: 'Search',
  },
  {
    slug: 'mcp-server-memory',
    title: 'Graph Knowledge & Memory MCP Server',
    description: 'Persistent knowledge graph memory allowing AI agents to retain facts and relations across turns.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/memory',
    installCmd: 'npx -y @modelcontextprotocol/server-memory',
    category: 'AI & Memory',
  },
  {
    slug: 'mcp-server-fetch',
    title: 'Web Fetch & HTML to Markdown MCP',
    description: 'Fetch any public URL and convert raw HTML into clean, token-efficient Markdown for LLM ingestion.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/fetch',
    installCmd: 'uvx mcp-server-fetch',
    category: 'Development',
  },
  {
    slug: 'mcp-server-puppeteer',
    title: 'Puppeteer Headless Browser MCP',
    description: 'Headless Chrome browser automation with console log streaming, click events, and full page snapshots.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer',
    installCmd: 'npx -y @modelcontextprotocol/server-puppeteer',
    category: 'Browser Automation',
  },
  {
    slug: 'sentry-mcp',
    title: 'Sentry Error Monitoring MCP',
    description: 'Query production error traces, stack frames, and issue summaries directly inside your coding agent.',
    githubUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sentry',
    installCmd: 'uvx mcp-server-sentry --auth-token YOUR_TOKEN',
    category: 'DevOps & Cloud',
  },
];

function inferCategory(text) {
  const t = text.toLowerCase();
  if (t.includes('sql') || t.includes('database') || t.includes('postgres') || t.includes('mongo') || t.includes('db') || t.includes('redis')) return 'Database';
  if (t.includes('browser') || t.includes('scrape') || t.includes('crawling') || t.includes('playwright') || t.includes('puppeteer')) return 'Browser Automation';
  if (t.includes('cloud') || t.includes('kubernetes') || t.includes('docker') || t.includes('aws') || t.includes('deploy') || t.includes('serverless')) return 'DevOps & Cloud';
  if (t.includes('search') || t.includes('google') || t.includes('brave') || t.includes('web')) return 'Search';
  if (t.includes('ai') || t.includes('llm') || t.includes('memory') || t.includes('embedding') || t.includes('vector')) return 'AI & Memory';
  if (t.includes('note') || t.includes('obsidian') || t.includes('todo') || t.includes('jira') || t.includes('notion')) return 'Productivity';
  return 'Development';
}

async function scrapeCommunityMcps(targetCount = 60) {
  console.log('\n==========================================================');
  console.log(`🌐 Splice Community MCP Scraper — Target: ${targetCount} Servers`);
  console.log('==========================================================\n');

  await initDb();

  let count = 0;

  // 1. Ingest Curated High-Usage Core Servers
  console.log('📦 Ingesting core essential MCP servers...');
  for (const s of CURATED_COMMUNITY_SERVERS) {
    const ok = await saveCommunityMcp(s);
    if (ok) {
      count++;
      console.log(`   ✅ Ingested Core: '${s.title}' (${s.category})`);
    }
  }

  // 2. Scrape Popular Servers from MCP Market Sitemap
  console.log('\n📡 Scraping popular ecosystem MCPs from MCP Market sitemap...');
  try {
    const sitemapRes = await fetch('https://mcpmarket.com/sitemap/tools-0.xml', {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SpliceBot/1.0)' },
      signal: AbortSignal.timeout(15000),
    });
    if (!sitemapRes.ok) throw new Error(`HTTP ${sitemapRes.status}`);

    const xml = await sitemapRes.text();
    const rawUrls = xml.match(/https:\/\/mcpmarket\.com\/server\/[a-zA-Z0-9_-]+/g) || [];
    const uniqueUrls = [...new Set(rawUrls)].slice(0, targetCount);

    console.log(`🎯 Found ${uniqueUrls.length} ecosystem targets. Fetching metadata in chunks...`);

    const CHUNK_SIZE = 5;
    for (let i = 0; i < uniqueUrls.length; i += CHUNK_SIZE) {
      const chunk = uniqueUrls.slice(i, i + CHUNK_SIZE);
      await Promise.all(
        chunk.map(async (url) => {
          const slug = url.split('/').pop();
          try {
            const res = await fetch(url, {
              headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SpliceBot/1.0)' },
              signal: AbortSignal.timeout(10000),
            });
            if (!res.ok) return;

            const html = await res.text();
            let title = html.match(/<title>([^<]*)<\/title>/)?.[1] || slug;
            title = title.split('|')[0].replace(/&amp;/g, '&').trim();

            let desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '';
            desc = desc.replace(/&amp;/g, '&').trim();

            const gh = html.match(/https:\/\/github\.com\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+/)?.[0];
            const category = inferCategory(title + ' ' + desc);

            // Infer installation command from github repo or npm convention
            let installCmd = '';
            if (gh) {
              const repo = gh.split('/').slice(-2).join('/');
              installCmd = `npx -y ${slug.includes('mcp') ? slug : `mcp-server-${slug}`}`;
            }

            const ok = await saveCommunityMcp({
              slug,
              title,
              description: desc,
              githubUrl: gh,
              installCmd,
              category,
              source: 'mcpmarket',
            });

            if (ok) {
              count++;
              console.log(`   ✅ [${count}] Scraped: '${title}' -> ${category}`);
            }
          } catch (e) {
            // Ignore single fetch error
          }
        })
      );
    }
  } catch (err) {
    console.warn('⚠️  Could not finish scraping MCP Market sitemap:', err.message);
  }

  console.log('\n==========================================================');
  console.log(`🎉 Ingestion Complete! Total Community MCPs in Neon DB: ${count}`);
  console.log('==========================================================\n');
}

const target = parseInt(process.argv[2] || '60', 10);
scrapeCommunityMcps(target).catch(console.error);

