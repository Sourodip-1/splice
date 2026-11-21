import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Command } from 'commander';
import { compileToSplice, SpliceRuntime, SpliceBundle } from '@postpipe/splice-core';
import { getSpliceBundle, listSpliceBundles } from '@postpipe/splice-store';

const program = new Command();

program
  .name('splice')
  .description('Splice by Postpipe - The ultra-lean Code Mode MCP engine')
  .version('0.1.0');

program
  .command('serve')
  .description('Serve an OpenAPI spec or pre-compiled bundle as a local Code Mode MCP server')
  .argument('<target>', 'Path to openapi.json/yaml, spec URL, or name of pre-compiled bundle (e.g. stripe, github, slack)')
  .option('-p, --port <number>', 'Port to listen on', '8080')
  .option('-k, --api-key <key>', 'Upstream API Key to automatically inject into requests')
  .option('-u, --base-url <url>', 'Override upstream API base URL')
  .action(async (target: string, options: { port: string; apiKey?: string; baseUrl?: string }) => {
    const port = parseInt(options.port, 10);
    let bundle: SpliceBundle | null = null;

    // Check if target matches pre-compiled bundle in store
    const storeBundle = await getSpliceBundle(target);
    if (storeBundle) {
      bundle = storeBundle;
    } else if (target.startsWith('http://') || target.startsWith('https://')) {
      console.log(`📡 Fetching remote OpenAPI spec from ${target}...`);
      const res = await fetch(target);
      const text = await res.text();
      bundle = compileToSplice(text);
    } else {
      const absPath = path.resolve(process.cwd(), target);
      console.log(`📂 Loading local spec from ${absPath}...`);
      const text = await fs.readFile(absPath, 'utf-8');
      bundle = compileToSplice(text);
    }

    if (!bundle) {
      console.error(`❌ Could not load or compile spec: ${target}`);
      process.exit(1);
    }

    const runtime = new SpliceRuntime(bundle);

    const server = http.createServer(async (req, res) => {
      // CORS headers
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      const url = new URL(req.url || '/', `http://localhost:${port}`);

      if (url.pathname === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok', bundle: bundle.name, endpoints: bundle.endpoints.length }));
        return;
      }

      if (url.pathname === '/mcp' || url.pathname === '/') {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const rpc = JSON.parse(body);
              const response = await runtime.handleMcpRequest(rpc);
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                jsonrpc: '2.0',
                id: rpc.id || null,
                ...response,
              }));
            } catch (err: any) {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: err.message } }));
            }
          });
          return;
        }

        // Return tools definition for GET
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const toolsRes = await runtime.handleMcpRequest({ method: 'tools/list' });
        res.end(JSON.stringify(toolsRes.result, null, 2));
        return;
      }

      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    });

    server.listen(port, () => {
      console.log('\n======================================================');
      console.log(`✨ Splice MCP Server Active: ${bundle.title}`);
      console.log(`🌐 Server URL: http://localhost:${port}/mcp`);
      console.log(`📊 Endpoints Indexed: ${bundle.endpoints.length}`);
      console.log(`⚡ Schema Footprint: ${bundle.metrics.spliceMcpTokens} tokens (Traditional: ${bundle.metrics.nativeMcpTokens.toLocaleString()} tokens)`);
      console.log(`📉 Token Reduction: ${bundle.metrics.reductionPercent}% Saved`);
      console.log('======================================================\n');
      console.log('Paste this into your Cursor or Claude Desktop config:');
      console.log(JSON.stringify({
        mcpServers: {
          [bundle.name]: {
            url: `http://localhost:${port}/mcp`
          }
        }
      }, null, 2));
      console.log('\nPress Ctrl+C to stop.\n');
    });
  });

program
  .command('calc')
  .description('Calculate token diet savings for any OpenAPI spec')
  .argument('<target>', 'Path to openapi.json/yaml or URL')
  .action(async (target: string) => {
    let rawText = '';
    if (target.startsWith('http://') || target.startsWith('https://')) {
      const res = await fetch(target);
      rawText = await res.text();
    } else {
      rawText = await fs.readFile(path.resolve(process.cwd(), target), 'utf-8');
    }

    const bundle = compileToSplice(rawText);
    console.log('\n--- Splice Token Diet Report ---');
    console.log(`API Name:             ${bundle.title}`);
    console.log(`Total Endpoints:      ${bundle.endpoints.length}`);
    console.log(`Traditional MCP Cost: ${bundle.metrics.nativeMcpTokens.toLocaleString()} tokens/turn`);
    console.log(`Splice Code Mode:     ${bundle.metrics.spliceMcpTokens} tokens/turn`);
    console.log(`Tokens Saved:         ${bundle.metrics.savedTokens.toLocaleString()} tokens (${bundle.metrics.reductionPercent}% reduction)`);
  });

program
  .command('list')
  .description('List available pre-compiled Splice bundles')
  .action(async () => {
    const bundles = await listSpliceBundles();
    console.log(`\nFound ${bundles.length} pre-compiled Splice bundles:`);
    for (const b of bundles) {
      console.log(` • ${b.name.padEnd(12)} - ${b.title.padEnd(24)} (${b.endpoints.length} endpoints, ${b.metrics.reductionPercent}% savings)`);
    }
  });

program.parse();

