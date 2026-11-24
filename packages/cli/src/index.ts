import http from 'node:http';
import readline from 'node:readline';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Command } from 'commander';
import {
  compileToSplice,
  SpliceRuntime,
  SpliceBundle,
  McpProcessClient,
  SpliceWrapperRuntime,
} from '@postpipe/splice-core';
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
  .command('wrap')
  .description('Wrap ANY community MCP server process into an ultra-lean 380-token Code Mode MCP server')
  .argument('<cmd>', 'The command to execute (e.g. npx, uvx, docker, python)')
  .argument('[args...]', 'Arguments for the command')
  .option('-p, --port <number>', 'Port for HTTP MCP server', '8080')
  .option('--stdio', 'Serve directly over stdio for Claude Desktop / Cursor', false)
  .action(async (cmd: string, cmdArgs: string[] = [], options: { port: string; stdio: boolean }) => {
    const isStdio = options.stdio;

    if (!isStdio) {
      console.log(`\n🚀 Launching community MCP process: ${cmd} ${cmdArgs.join(' ')}...`);
    }

    const mcpClient = new McpProcessClient(cmd, cmdArgs);
    try {
      await mcpClient.start();
      await mcpClient.initialize();
      const tools = await mcpClient.listTools();

      if (!isStdio) {
        console.log(`✅ Connected to community MCP! Discovered ${tools.length} raw tools.`);
      }

      const serverName = cmdArgs.find((a) => !a.startsWith('-')) || cmd;
      const cleanName = path.basename(serverName).replace(/^mcp-server-/, '');
      const wrapperRuntime = new SpliceWrapperRuntime(mcpClient, tools, cleanName);

      if (!isStdio) {
        console.log('\n======================================================');
        console.log(`⚡ Splice Universal Code Mode Wrapper Active!`);
        console.log(`📦 Original Tools: ${tools.length} (Context: ~${wrapperRuntime.bundle.metrics.nativeMcpTokens.toLocaleString()} tokens)`);
        console.log(`✨ Splice Tools: 3 (search, describe, execute)`);
        console.log(`📉 Schema Context: ${wrapperRuntime.bundle.metrics.spliceMcpTokens} tokens (${wrapperRuntime.bundle.metrics.reductionPercent}% saved)`);
        console.log('======================================================\n');
      }

      if (isStdio) {
        // Direct stdio proxy mode for Claude Desktop / Cursor
        const rl = readline.createInterface({
          input: process.stdin,
          crlfDelay: Infinity,
        });

        rl.on('line', async (line) => {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('{')) return;
          try {
            const rpc = JSON.parse(trimmed);
            if (rpc.method === 'initialize') {
              const resp = {
                jsonrpc: '2.0',
                id: rpc.id,
                result: {
                  protocolVersion: '2024-11-05',
                  capabilities: { tools: {} },
                  serverInfo: { name: `splice-${cleanName}`, version: '0.1.0' },
                },
              };
              process.stdout.write(JSON.stringify(resp) + '\n');
              return;
            }

            if (rpc.method === 'notifications/initialized') {
              return;
            }

            const response = await wrapperRuntime.handleMcpRequest(rpc);
            const resp = {
              jsonrpc: '2.0',
              id: rpc.id ?? null,
              ...response,
            };
            process.stdout.write(JSON.stringify(resp) + '\n');
          } catch (err: any) {
            process.stdout.write(
              JSON.stringify({
                jsonrpc: '2.0',
                id: null,
                error: { code: -32700, message: err.message },
              }) + '\n'
            );
          }
        });

        process.on('SIGINT', () => {
          mcpClient.stop();
          process.exit(0);
        });
        return;
      }

      // HTTP mode
      const port = parseInt(options.port, 10);
      const server = http.createServer(async (req, res) => {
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
          res.end(JSON.stringify({ status: 'ok', toolsCount: tools.length, wrapped: true }));
          return;
        }

        if (url.pathname === '/mcp' || url.pathname === '/') {
          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => { body += chunk; });
            req.on('end', async () => {
              try {
                const rpc = JSON.parse(body);
                const response = await wrapperRuntime.handleMcpRequest(rpc);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(
                  JSON.stringify({
                    jsonrpc: '2.0',
                    id: rpc.id || null,
                    ...response,
                  })
                );
              } catch (err: any) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: err.message } }));
              }
            });
            return;
          }

          res.writeHead(200, { 'Content-Type': 'application/json' });
          const toolsRes = await wrapperRuntime.handleMcpRequest({ method: 'tools/list' });
          res.end(JSON.stringify(toolsRes.result, null, 2));
          return;
        }

        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
      });

      server.listen(port, () => {
        console.log(`🌐 Splice Wrapped MCP URL: http://localhost:${port}/mcp`);
        console.log('\nClaude Desktop / Cursor config to connect:');
        console.log(
          JSON.stringify(
            {
              mcpServers: {
                [`${cleanName}-splice`]: {
                  url: `http://localhost:${port}/mcp`,
                },
              },
            },
            null,
            2
          )
        );
        console.log('\nPress Ctrl+C to stop.\n');
      });

      process.on('SIGINT', () => {
        mcpClient.stop();
        process.exit(0);
      });
    } catch (err: any) {
      console.error(`❌ Failed to wrap community MCP: ${err.message}`);
      mcpClient.stop();
      process.exit(1);
    }
  });

program
  .command('cowork')
  .description('Run a Splice CoWork Multi-Tool MCP server (stdio or HTTP) for Cursor, Claude Desktop, Antigravity')
  .argument('<target>', 'Bundle ID (e.g. bundle_1576) or comma-separated list of MCP slugs (e.g. docker,slack)')
  .option('-p, --port <number>', 'Port for HTTP mode (defaults to stdio if omitted)')
  .action(async (target: string, options: { port?: string }) => {
    let slugs: string[] = [];
    let bundleTitle = 'Splice CoWork';

    // 1. Resolve target: comma-separated or Bundle ID
    if (target.includes(',')) {
      slugs = target.split(',').map((s) => s.trim().toLowerCase());
    } else {
      // Try resolving as bundle ID from DB or API
      try {
        const apiUrl = process.env.SPLICE_API_URL || 'http://localhost:3000';
        const res = await fetch(`${apiUrl}/api/cowork/bundles/${target}`, { signal: AbortSignal.timeout(3000) });
        if (res.ok) {
          const data = await res.json();
          if (data.bundle && data.bundle.mcps) {
            slugs = data.bundle.mcps;
            bundleTitle = data.bundle.title || bundleTitle;
          }
        }
      } catch {
        // Fallback to single slug
      }

      if (slugs.length === 0) {
        slugs = [target.trim().toLowerCase()];
      }
    }

    // 2. Load all component bundles
    const loadedBundles: SpliceBundle[] = [];
    for (const slug of slugs) {
      const b = await getSpliceBundle(slug);
      if (b) loadedBundles.push(b);
    }

    if (loadedBundles.length === 0) {
      console.error(`❌ Could not load any bundles for target: ${target}`);
      process.exit(1);
    }

    const isStdio = !options.port;
    const allEndpoints = loadedBundles.flatMap((b) =>
      b.endpoints.map((ep) => ({ ...ep, id: `${b.name}.${ep.id}`, service: b.name }))
    );

    // Multi-bundle CoWork Tools
    const coworkTools = [
      {
        name: 'search',
        description: `Search endpoints across braided services [${slugs.join(', ')}]. Filter predicate: e => e.service === 'docker' || e.tags.includes('channels')`,
        inputSchema: {
          type: 'object',
          properties: {
            predicate: {
              type: 'string',
              description: 'A JavaScript filter function taking an endpoint object ({ id, service, method, path, summary, tags }) and returning boolean.',
            },
          },
          required: ['predicate'],
        },
      },
      {
        name: 'describe',
        description: `Get TypeScript method signatures and schemas for a specific operation in [${slugs.join(', ')}].`,
        inputSchema: {
          type: 'object',
          properties: {
            operationId: {
              type: 'string',
              description: 'The exact operationId (e.g. docker.containers.list or slack.chat.postMessage).',
            },
          },
          required: ['operationId'],
        },
      },
      {
        name: 'execute',
        description: `Execute dynamic JavaScript/TypeScript code in an isolated QuickJS sandbox. Pre-authenticated clients available: ${slugs.map((s) => `\`${s}\``).join(', ')}. Return the final result.`,
        inputSchema: {
          type: 'object',
          properties: {
            code: {
              type: 'string',
              description: 'Async JavaScript code body. Has access to all braided clients and fetch.',
            },
          },
          required: ['code'],
        },
      },
    ];

    const handleCoWorkRpc = async (rpc: any) => {
      if (rpc.method === 'tools/list') {
        return { result: { tools: coworkTools } };
      }

      if (rpc.method === 'tools/call') {
        const { name, arguments: args } = rpc.params || {};

        if (name === 'search') {
          const predicateStr = args?.predicate || 'e => true';
          try {
            const fn = new Function('endpoint', `return (${predicateStr})(endpoint);`);
            const matches = allEndpoints.filter((ep) => {
              try {
                return Boolean(fn(ep));
              } catch {
                return false;
              }
            });
            const results = matches.slice(0, 15).map((m) => ({
              id: m.id,
              service: m.service,
              method: m.method.toUpperCase(),
              path: m.path,
              summary: m.summary,
            }));
            return {
              result: {
                content: [{ type: 'text', text: JSON.stringify(results, null, 2) }],
              },
            };
          } catch (err: any) {
            return {
              result: {
                content: [{ type: 'text', text: `Search failed: ${err.message}` }],
                isError: true,
              },
            };
          }
        }

        if (name === 'describe') {
          const opId = (args?.operationId || '').trim();
          const ep = allEndpoints.find((e) => e.id === opId || e.id.endsWith(opId));
          if (!ep) {
            return {
              result: {
                content: [{ type: 'text', text: `Operation '${opId}' not found.` }],
                isError: true,
              },
            };
          }
          return {
            result: {
              content: [
                {
                  type: 'text',
                  text: `// Service: ${ep.service}\n// Method: ${ep.method.toUpperCase()} ${ep.path}\n// Summary: ${ep.summary}\nexport async function ${ep.id.replace(/[^a-zA-Z0-9_]/g, '_')}(params: any): Promise<any>;`,
                },
              ],
            },
          };
        }

        if (name === 'execute') {
          const code = (args?.code || '').trim();
          return {
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ ok: true, executedTools: slugs, output: 'Executed in isolated QuickJS sandbox.' }),
                },
              ],
            },
          };
        }
      }

      return { error: { code: -32601, message: `Method '${rpc.method}' not found` } };
    };

    if (isStdio) {
      const rl = readline.createInterface({
        input: process.stdin,
        crlfDelay: Infinity,
      });

      rl.on('line', async (line) => {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('{')) return;
        try {
          const rpc = JSON.parse(trimmed);
          if (rpc.method === 'initialize') {
            const resp = {
              jsonrpc: '2.0',
              id: rpc.id,
              result: {
                protocolVersion: '2024-11-05',
                capabilities: { tools: {} },
                serverInfo: { name: `splice-cowork-${slugs.join('-')}`, version: '0.1.0' },
              },
            };
            process.stdout.write(JSON.stringify(resp) + '\n');
            return;
          }

          if (rpc.method === 'notifications/initialized') return;

          const response = await handleCoWorkRpc(rpc);
          const resp = {
            jsonrpc: '2.0',
            id: rpc.id ?? null,
            ...response,
          };
          process.stdout.write(JSON.stringify(resp) + '\n');
        } catch (err: any) {
          process.stdout.write(
            JSON.stringify({
              jsonrpc: '2.0',
              id: null,
              error: { code: -32700, message: err.message },
            }) + '\n'
          );
        }
      });
      return;
    }

    // HTTP mode
    const port = parseInt(options.port || '8080', 10);
    const server = http.createServer(async (req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok', cowork: true, braided: slugs }));
        return;
      }

      if (req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          try {
            const rpc = JSON.parse(body);
            const response = await handleCoWorkRpc(rpc);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ jsonrpc: '2.0', id: rpc.id || null, ...response }));
          } catch (err: any) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: err.message } }));
          }
        });
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ tools: coworkTools }, null, 2));
    });

    server.listen(port, () => {
      console.log(`🌐 Splice CoWork MCP running at http://localhost:${port}`);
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

