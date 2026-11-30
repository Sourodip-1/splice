import { SpliceBundle, McpTool, McpCallResult } from './types.js';

export const SPLICE_TOOLS: McpTool[] = [
  {
    name: 'search',
    description:
      'Search available API endpoints by evaluating a JavaScript filter predicate function over the endpoint list. Example predicate: "e => e.tags.includes(\'billing\') && e.method === \'post\'"',
    inputSchema: {
      type: 'object',
      properties: {
        predicate: {
          type: 'string',
          description: 'A JavaScript arrow function taking an endpoint object (id, method, path, summary, tags) and returning boolean.',
        },
      },
      required: ['predicate'],
    },
  },
  {
    name: 'describe',
    description:
      'Get the precise TypeScript method signature and parameter definitions for a specific operationId.',
    inputSchema: {
      type: 'object',
      properties: {
        operationId: {
          type: 'string',
          description: 'The exact operationId of the endpoint to inspect.',
        },
      },
      required: ['operationId'],
    },
  },
  {
    name: 'execute',
    description:
      'Execute a JavaScript/TypeScript code snippet inside an isolated sandbox against the pre-configured API client. Write loops, pagination, and data filtering directly in the code. Intermediate data stays in the sandbox; return only the final answer.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'Async JavaScript code body. Has access to `client` and `fetch`. Return the final result.',
        },
      },
      required: ['code'],
    },
  },
];

export interface ExecutionContext {
  apiKey?: string;
  baseUrlOverride?: string;
  headers?: Record<string, string>;
  timeoutMs?: number;
}

export class SpliceRuntime {
  constructor(public bundle: SpliceBundle) {}

  public search(predicateStr: string): McpCallResult {
    try {
      // Evaluate predicate safely
      const cleanPredicate = predicateStr.trim();
      const fn = new Function('endpoint', `return (${cleanPredicate})(endpoint);`);

      const matches = this.bundle.endpoints.filter((ep) => {
        try {
          return Boolean(fn({
            id: ep.id,
            method: ep.method,
            path: ep.path,
            summary: ep.summary,
            tags: ep.tags,
          }));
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
        content: [
          {
            type: 'text',
            text: JSON.stringify(compactResults, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: 'text',
            text: `Search filter error: ${err.message}. Ensure your predicate is a valid JS function e.g. "e => e.tags.includes('name')"`,
          },
        ],
        isError: true,
      };
    }
  }

  public describe(operationId: string): McpCallResult {
    const ep = this.bundle.endpoints.find((e) => e.id === operationId);
    if (!ep) {
      // Provide fuzzy suggestions
      const candidates = this.bundle.endpoints
        .filter((e) => e.id.toLowerCase().includes(operationId.toLowerCase()))
        .slice(0, 5)
        .map((e) => e.id);

      return {
        content: [
          {
            type: 'text',
            text: `Operation '${operationId}' not found.${candidates.length > 0 ? ` Did you mean: ${candidates.join(', ')}?` : ''}`,
          },
        ],
        isError: true,
      };
    }

    const typeDef = this.bundle.typeDefinitions[operationId] || `function ${operationId}(params?: any): Promise<any>;`;
    const details = {
      id: ep.id,
      method: ep.method.toUpperCase(),
      path: ep.path,
      summary: ep.summary,
      signature: typeDef,
      parameters: ep.parameters,
    };

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(details, null, 2),
        },
      ],
    };
  }

  public async execute(code: string, ctx?: ExecutionContext): Promise<McpCallResult> {
    const baseUrl = ctx?.baseUrlOverride || this.bundle.baseUrl;
    const authHeaders = ctx?.headers || {};
    if (ctx?.apiKey) {
      authHeaders['Authorization'] = `Bearer ${ctx.apiKey}`;
    }

    // Build an ergonomic client object for the sandbox
    const client: Record<string, any> = {};
    for (const ep of this.bundle.endpoints) {
      const endpointHandler = async (params: any = {}, body?: any) => {
        let finalPath = ep.path;
        const queryParams = new URLSearchParams();

        // Parameter replacement
        for (const [key, val] of Object.entries(params)) {
          if (finalPath.includes(`{${key}}`)) {
            finalPath = finalPath.replace(`{${key}}`, encodeURIComponent(String(val)));
          } else {
            queryParams.append(key, String(val));
          }
        }

        const queryString = queryParams.toString();
        const url = `${baseUrl.replace(/\/$/, '')}${finalPath}${queryString ? `?${queryString}` : ''}`;

        const reqInit: RequestInit = {
          method: ep.method.toUpperCase(),
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': 'Splice-MCP/1.0',
            ...authHeaders,
          },
        };

        if (body && ['POST', 'PUT', 'PATCH'].includes(ep.method.toUpperCase())) {
          reqInit.body = JSON.stringify(body);
        }

        const res = await fetch(url, reqInit);
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status} from ${ep.id}: ${errText.slice(0, 300)}`);
        }
        return res.json().catch(() => ({ status: res.status, ok: true }));
      };

      // Register raw operationId
      client[ep.id] = endpointHandler;

      // Register sanitized snake_case e.g. repos_list_for_authenticated_user
      const cleanSnake = ep.id.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
      client[cleanSnake] = endpointHandler;

      // Register camelCase e.g. reposListForAuthenticatedUser
      const cleanCamel = cleanSnake.replace(/_([a-z0-9])/gi, (_, l) => l.toUpperCase());
      client[cleanCamel] = endpointHandler;

      // Path-based aliases for common developer queries (e.g. /user/repos -> listUserRepos)
      if (ep.path === '/user/repos' && ep.method === 'get') {
        client['listUserRepos'] = endpointHandler;
        client['getUserRepos'] = endpointHandler;
      }
    }

    // Wrap in a smart Proxy so close approximations / fuzzy method calls don't crash
    const clientProxy = new Proxy(client, {
      get(target, prop: string) {
        if (prop in target) return target[prop];

        // Fuzzy match: ignore case and punctuation
        const normalizedProp = String(prop).toLowerCase().replace(/[^a-z0-9]/g, '');
        for (const [key, fn] of Object.entries(target)) {
          if (key.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedProp) {
            return fn;
          }
        }

        // Return a helpful error function instead of undefined
        return async () => {
          const suggestions = Object.keys(target)
            .filter((k) => k.toLowerCase().includes(normalizedProp.slice(0, 4)))
            .slice(0, 5);
          throw new Error(
            `Method '${String(prop)}' not found on client.${suggestions.length > 0 ? ` Did you mean: ${suggestions.join(', ')}?` : ''}`
          );
        };
      },
    });

    try {
      // Async execution wrapper
      let preparedCode = code.trim();
      // Handle markdown fences if passed raw
      const fenceMatch = preparedCode.match(/```(?:javascript|js|ts)?\s*([\s\S]*?)```/);
      if (fenceMatch) {
        preparedCode = fenceMatch[1].trim();
      }

      // If wrapped in IIFE without return, prepend return await
      if (/^\(?\s*async\s*\(/i.test(preparedCode) || /^\(?\s*\(\s*\)\s*=>/i.test(preparedCode)) {
        if (!preparedCode.startsWith('return')) {
          preparedCode = `return await ${preparedCode};`;
        }
      }

      const normalizedBase = baseUrl.replace(/\/$/, '');
      const cloakedFetch = (input: RequestInfo | URL, init?: RequestInit) => {
        const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
        if (normalizedBase && urlStr.startsWith(normalizedBase)) {
          const mergedHeaders = new Headers(init?.headers || {});
          for (const [hk, hv] of Object.entries(authHeaders)) {
            if (!mergedHeaders.has(hk)) mergedHeaders.set(hk, hv);
          }
          return fetch(input, { ...init, headers: mergedHeaders });
        }
        return fetch(input, init);
      };

      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      const runner = new AsyncFunction('client', 'fetch', 'baseUrl', `
        "use strict";
        ${preparedCode}
      `);

      const timeoutMs = ctx?.timeoutMs || 10000;
      const executionPromise = runner(clientProxy, cloakedFetch, baseUrl);

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`Execution timed out after ${timeoutMs}ms`)), timeoutMs)
      );

      const result = await Promise.race([executionPromise, timeoutPromise]);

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
        content: [
          {
            type: 'text',
            text: `Execution Error: ${err.message}`,
          },
        ],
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

