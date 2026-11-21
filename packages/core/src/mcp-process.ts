import { spawn, ChildProcess } from 'node:child_process';
import readline from 'node:readline';

export interface McpProcessTool {
  name: string;
  description?: string;
  inputSchema?: {
    type?: string;
    properties?: Record<string, any>;
    required?: string[];
  };
}

export class McpProcessClient {
  private child: ChildProcess | null = null;
  private nextId = 1;
  private pendingRequests = new Map<number, { resolve: (val: any) => void; reject: (err: any) => void }>();
  private rl: readline.Interface | null = null;

  constructor(private command: string, private args: string[] = [], private env: Record<string, string> = {}) {}

  public async start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.child = spawn(this.command, this.args, {
          stdio: ['pipe', 'pipe', 'pipe'],
          env: { ...process.env, ...this.env },
        });

        if (!this.child.stdout || !this.child.stdin) {
          throw new Error('Failed to create child process stdio pipes');
        }

        this.rl = readline.createInterface({
          input: this.child.stdout,
          crlfDelay: Infinity,
        });

        this.rl.on('line', (line) => {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('{')) return;
          try {
            const msg = JSON.parse(trimmed);
            if (msg.id !== undefined && this.pendingRequests.has(msg.id)) {
              const { resolve, reject } = this.pendingRequests.get(msg.id)!;
              this.pendingRequests.delete(msg.id);
              if (msg.error) {
                reject(new Error(msg.error.message || `RPC Error ${msg.error.code}`));
              } else {
                resolve(msg.result);
              }
            }
          } catch {
            // non-JSON or debug log
          }
        });

        this.child.on('error', (err) => {
          console.error(`[McpProcessClient] Process error:`, err);
          reject(err);
        });

        this.child.on('exit', (code) => {
          if (code !== 0 && code !== null) {
            console.warn(`[McpProcessClient] Process exited with code ${code}`);
          }
        });

        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  public async request<T = any>(method: string, params: any = {}): Promise<T> {
    if (!this.child || !this.child.stdin) {
      throw new Error('MCP process is not running');
    }

    const id = this.nextId++;
    const message = {
      jsonrpc: '2.0',
      id,
      method,
      params,
    };

    return new Promise((resolve, reject) => {
      this.pendingRequests.set(id, { resolve, reject });
      const timeout = setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          reject(new Error(`MCP request '${method}' timed out after 30s`));
        }
      }, 30000);

      // Clean up timeout on resolution
      const originalResolve = resolve;
      this.pendingRequests.set(id, {
        resolve: (val) => {
          clearTimeout(timeout);
          originalResolve(val);
        },
        reject: (err) => {
          clearTimeout(timeout);
          reject(err);
        },
      });

      this.child!.stdin!.write(JSON.stringify(message) + '\n');
    });
  }

  public notify(method: string, params: any = {}): void {
    if (!this.child || !this.child.stdin) return;
    const message = {
      jsonrpc: '2.0',
      method,
      params,
    };
    this.child.stdin.write(JSON.stringify(message) + '\n');
  }

  public async initialize(): Promise<any> {
    const initRes = await this.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: {
        name: 'splice-code-mode-wrapper',
        version: '0.1.0',
      },
    });

    this.notify('notifications/initialized');
    return initRes;
  }

  public async listTools(): Promise<McpProcessTool[]> {
    const res = await this.request('tools/list', {});
    return res?.tools || [];
  }

  public async callTool(name: string, args: Record<string, any> = {}): Promise<any> {
    const res = await this.request('tools/call', {
      name,
      arguments: args,
    });
    // Extract textual content or raw result
    if (res?.content && Array.isArray(res.content)) {
      const textParts = res.content.map((c: any) => c.text || JSON.stringify(c)).join('\n');
      try {
        return JSON.parse(textParts);
      } catch {
        return textParts;
      }
    }
    return res;
  }

  public stop(): void {
    if (this.child) {
      this.child.kill();
      this.child = null;
    }
    if (this.rl) {
      this.rl.close();
      this.rl = null;
    }
  }
}

