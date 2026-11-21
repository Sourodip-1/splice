import { McpProcessClient, McpProcessTool } from './mcp-process.js';
import { SpliceBundle, SpliceEndpoint, McpCallResult, McpTool } from './types.js';
import { SPLICE_TOOLS, ExecutionContext } from './runtime.js';
import { calculateTokenMetrics } from './calculator.js';

export function convertMcpToolsToSpliceBundle(tools: McpProcessTool[], serverName = 'community-mcp'): SpliceBundle {
  const endpoints: SpliceEndpoint[] = [];
  const typeDefinitions: Record<string, string> = {};

  for (const tool of tools) {
    const paramsList: any[] = [];
    const props = tool.inputSchema?.properties || {};
    const required = tool.inputSchema?.required || [];

    const tsProps = Object.entries(props).map(([propName, propDef]: [string, any]) => {
      const isReq = required.includes(propName);
      paramsList.push({
        name: propName,
        in: 'query',
        required: isReq,
        type: propDef.type || 'any',
        description: propDef.description,
      });
      return `    ${propName}${isReq ? '' : '?'}: ${propDef.type === 'integer' ? 'number' : propDef.type || 'any'};${propDef.description ? ` // ${propDef.description}` : ''}`;
    });

    const signature = `/** ${tool.description || tool.name} */\nfunction ${tool.name}(params: {\n${tsProps.join('\n')}\n  }): Promise<any>;`;

    typeDefinitions[tool.name] = signature;

    endpoints.push({
      id: tool.name,
      method: 'post',
      path: `/${tool.name}`,
      summary: tool.description || `Execute ${tool.name}`,
      tags: ['community-tools'],
      parameters: paramsList,
    });
  }

  const metrics = calculateTokenMetrics(endpoints.length);

  return {
    name: serverName,
    version: '1.0.0',
    title: `${serverName} (Code Mode)`,
    description: `Splice Code Mode wrapper around ${serverName}`,
    baseUrl: 'mcp://local-process',
    endpoints,
    typeDefinitions,
    metrics,
    createdAt: new Date().toISOString(),
  };
}

export class SpliceWrapperRuntime {
  public bundle: SpliceBundle;

  constructor(public mcpClient: McpProcessClient, tools: McpProcessTool[], serverName?: string) {
    this.bundle = convertMcpToolsToSpliceBundle(tools, serverName);
  }

  public search(predicateStr: string): McpCallResult {
    try {
      const cleanPredicate = predicateStr.trim();
      const fn = new Function('endpoint', `return (${cleanPredicate})(endpoint);`);

      const matches = this.bundle.endpoints.filter((ep) => {
        try {
          return Boolean(
            fn({
              id: ep.id,
              method: ep.method,
              path: ep.path,
              summary: ep.summary,
              tags: ep.tags,
            })
          );
        } catch {
          return false;
        }
      });

      const compactResults = matches.map((m) => ({
        id: m.id,
        method: m.method.toUpperCase(),
        path: m.path,
        summary: m.summary,
        tags: m.tags,
      }));

      return {
        content: [{ type: 'text', text: JSON.stringify(compactResults, null, 2) }],
      };
    } catch (err: any) {
      return {
        content: [{ type: 'text', text: `Search filter error: ${err.message}` }],
        isError: true,
      };
    }
  }

  public describe(operationId: string): McpCallResult {
    const ep = this.bundle.endpoints.find((e) => e.id === operationId);
    if (!ep) {
      return {
        content: [{ type: 'text', text: `Tool '${operationId}' not found.` }],
        isError: true,
      };
    }

    const typeDef = this.bundle.typeDefinitions[operationId] || `function ${operationId}(params?: any): Promise<any>;`;
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              id: ep.id,
              summary: ep.summary,
              signature: typeDef,
              parameters: ep.parameters,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  public async execute(code: string, ctx?: ExecutionContext): Promise<McpCallResult> {
    // Ergonomic client object mapping each tool call to the live MCP process
    const client: Record<string, any> = {};

    for (const ep of this.bundle.endpoints) {
      const toolHandler = async (params: any = {}) => {
        try {
          return await this.mcpClient.callTool(ep.id, params);
        } catch (err: any) {
          throw new Error(`MCP Tool '${ep.id}' failed: ${err.message}`);
        }
      };

      // Raw tool name
      client[ep.id] = toolHandler;

      // snake_case
      const cleanSnake = ep.id.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
      client[cleanSnake] = toolHandler;

      // camelCase
      const cleanCamel = cleanSnake.replace(/_([a-z0-9])/gi, (_, l) => l.toUpperCase());
      client[cleanCamel] = toolHandler;
    }

    // Fuzzy matching proxy
    const clientProxy = new Proxy(client, {
      get(target, prop: string) {
        if (prop in target) return target[prop];
        const normalized = String(prop).toLowerCase().replace(/[^a-z0-9]/g, '');
        for (const [k, fn] of Object.entries(target)) {
          if (k.toLowerCase().replace(/[^a-z0-9]/g, '') === normalized) return fn;
        }
        return async () => {
          throw new Error(`Tool '${String(prop)}' not found on MCP client.`);
        };
      },
    });

    try {
      let preparedCode = code.trim();
      const fenceMatch = preparedCode.match(/```(?:javascript|js|ts)?\s*([\s\S]*?)```/);
      if (fenceMatch) {
        preparedCode = fenceMatch[1].trim();
      }

      if (/^\(?\s*async\s*\(/i.test(preparedCode) || /^\(?\s*\(\s*\)\s*=>/i.test(preparedCode)) {
        if (!preparedCode.startsWith('return')) {
          preparedCode = `return await ${preparedCode};`;
        }
      }

      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      const runner = new AsyncFunction('client', 'fetch', 'baseUrl', `
        "use strict";
        ${preparedCode}
      `);

      const timeoutMs = ctx?.timeoutMs || 30000;
      const execPromise = runner(clientProxy, fetch, this.bundle.baseUrl);
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`Execution timed out after ${timeoutMs}ms`)), timeoutMs)
      );

      const result = await Promise.race([execPromise, timeoutPromise]);

      return {
        content: [
          {
            type: 'text',
            text: typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [{ type: 'text', text: `Execution Error: ${err.message}` }],
        isError: true,
      };
    }
  }

  public async handleMcpRequest(
    request: {
      method: string;
      params?: any;
    },
    ctx?: ExecutionContext
  ): Promise<{ result?: any; error?: any }> {
    if (request.method === 'tools/list') {
      return {
        result: {
          tools: SPLICE_TOOLS,
        },
      };
    }

    if (request.method === 'tools/call') {
      const toolName = request.params?.name;
      const args = request.params?.arguments || {};

      if (toolName === 'search') {
        const res = this.search(args.predicate || '() => true');
        return { result: res };
      }

      if (toolName === 'describe') {
        const res = this.describe(args.operationId || '');
        return { result: res };
      }

      if (toolName === 'execute') {
        const res = await this.execute(args.code || '', ctx);
        return { result: res };
      }

      return {
        error: {
          code: -32601,
          message: `Unknown tool '${toolName}'. Available tools: search, describe, execute`,
        },
      };
    }

    return {
      error: {
        code: -32601,
        message: `Method '${request.method}' not supported`,
      },
    };
  }
}
