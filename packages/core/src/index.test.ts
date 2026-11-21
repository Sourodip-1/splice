import test from 'node:test';
import assert from 'node:assert';
import {
  compileToSplice,
  SpliceRuntime,
  convertMcpToolsToSpliceBundle,
  SpliceWrapperRuntime,
} from './index.js';

const SAMPLE_OPENAPI = {
  openapi: '3.0.0',
  info: {
    title: 'Test Billing API',
    version: '1.0.0',
    description: 'API for managing invoices and customers',
  },
  servers: [{ url: 'https://api.testbilling.com/v1' }],
  paths: {
    '/customers': {
      get: {
        operationId: 'listCustomers',
        summary: 'List all customers',
        tags: ['customers'],
        parameters: [
          { name: 'limit', in: 'query', schema: { type: 'integer' } },
        ],
      },
      post: {
        operationId: 'createCustomer',
        summary: 'Create a new customer',
        tags: ['customers'],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email'],
                properties: {
                  email: { type: 'string' },
                  name: { type: 'string' },
                },
              },
            },
          },
        },
      },
    },
    '/invoices': {
      post: {
        operationId: 'createInvoice',
        summary: 'Create an invoice',
        tags: ['invoices'],
        parameters: [
          { name: 'customerId', in: 'query', required: true, schema: { type: 'string' } },
        ],
      },
    },
  },
};

test('Splice Core Compiler & Runtime', async (t) => {
  await t.test('compiles OpenAPI into a lean SpliceBundle', () => {
    const bundle = compileToSplice(SAMPLE_OPENAPI);
    assert.strictEqual(bundle.name, 'test-billing-api');
    assert.strictEqual(bundle.endpoints.length, 3);
    assert.strictEqual(bundle.metrics.spliceMcpTokens, 380);
    assert.ok(bundle.metrics.reductionPercent > 45);
  });

  await t.test('runtime: search with predicate function', () => {
    const bundle = compileToSplice(SAMPLE_OPENAPI);
    const runtime = new SpliceRuntime(bundle);

    const res = runtime.search('e => e.tags.includes("customers")');
    assert.strictEqual(res.isError, undefined);
    const parsed = JSON.parse(res.content[0].text);
    assert.strictEqual(parsed.length, 2);
    assert.strictEqual(parsed[0].id, 'listCustomers');
  });

  await t.test('runtime: describe returns compact TypeScript signature', () => {
    const bundle = compileToSplice(SAMPLE_OPENAPI);
    const runtime = new SpliceRuntime(bundle);

    const res = runtime.describe('createCustomer');
    assert.strictEqual(res.isError, undefined);
    const parsed = JSON.parse(res.content[0].text);
    assert.ok(parsed.signature.includes('function createCustomer'));
    assert.ok(parsed.signature.includes('email: string'));
  });

  await t.test('runtime: execute runs safe sandbox code and returns result', async () => {
    const bundle = compileToSplice(SAMPLE_OPENAPI);
    const runtime = new SpliceRuntime(bundle);

    const code = `
      const numbers = [10, 20, 30, 40];
      const sum = numbers.reduce((a, b) => a + b, 0);
      return { total: sum, message: "Calculated in sandbox" };
    `;

    const res = await runtime.execute(code);
    assert.strictEqual(res.isError, undefined);
    const parsed = JSON.parse(res.content[0].text);
    assert.strictEqual(parsed.total, 100);
    assert.strictEqual(parsed.message, 'Calculated in sandbox');
  });

  await t.test('wrapper: converts raw MCP tools into 380-token Code Mode bundle', () => {
    const rawTools = [
      {
        name: 'execute_sql',
        description: 'Run SQL query on database',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: 'SQL query' } },
          required: ['query'],
        },
      },
      {
        name: 'list_tables',
        description: 'List all database tables',
        inputSchema: { type: 'object', properties: {} },
      },
    ];

    const bundle = convertMcpToolsToSpliceBundle(rawTools, 'mock-postgres');
    assert.strictEqual(bundle.name, 'mock-postgres');
    assert.strictEqual(bundle.endpoints.length, 2);
    assert.strictEqual(bundle.metrics.spliceMcpTokens, 380);
    assert.ok(bundle.typeDefinitions['execute_sql'].includes('function execute_sql'));
  });

  await t.test('wrapper runtime: executes in-sandbox code against mock community client', async () => {
    const rawTools = [
      {
        name: 'get_user_count',
        description: 'Get total user count',
        inputSchema: { type: 'object', properties: {} },
      },
    ];

    const mockMcpClient: any = {
      callTool: async (name: string) => {
        if (name === 'get_user_count') return { count: 42 };
        throw new Error('Unknown tool');
      },
    };

    const wrapper = new SpliceWrapperRuntime(mockMcpClient, rawTools, 'mock-server');
    const code = `
      const res = await client.get_user_count();
      return { answer: res.count * 2 };
    `;

    const result = await wrapper.execute(code);
    assert.strictEqual(result.isError, undefined);
    const parsed = JSON.parse(result.content[0].text);
    assert.strictEqual(parsed.answer, 84);
  });
});

