import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMcpExtractionPrompt,
  extractJsonObject,
  slugify,
  validateMcpSubmission,
} from './mcp-submission.ts';

const validSubmission = {
  name: 'Weather MCP',
  slug: 'weather-mcp',
  version: '1.2.0',
  shortDescription: 'Weather forecasts over MCP.',
  description: 'A full MCP server that returns forecasts.',
  category: 'Developer Tools',
  tags: ['weather', 'mcp'],
  logoUrl: 'https://cdn.example.com/logo.png',
  websiteUrl: 'https://example.com',
  githubUrl: 'https://github.com/acme/weather-mcp',
  docsUrl: 'https://docs.example.com',
  transports: ['stdio'],
  manifest: {
    transport: 'stdio',
    command: 'npx',
    args: ['-y', '@acme/weather-mcp'],
    url: null,
    env: { WEATHER_API_KEY: '${WEATHER_API_KEY}' },
    requiredEnv: ['WEATHER_API_KEY'],
    tools: [
      {
        name: 'get_forecast',
        description: 'Get a forecast',
        inputSchema: {
          type: 'object',
          properties: { city: { type: 'string' } },
          required: ['city'],
        },
      },
    ],
    resources: [],
    prompts: [],
    dependencies: ['node >= 18'],
    exampleUseCases: ['Forecast for Berlin'],
  },
};

test('accepts and normalizes a complete submission', () => {
  const result = validateMcpSubmission(validSubmission);
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.name, 'Weather MCP');
  assert.equal(result.value?.slug, 'weather-mcp');
  assert.equal(result.value?.version, '1.2.0');
  assert.equal(result.value?.category, 'Developer Tools');
  assert.equal(result.value?.logoUrl, 'https://cdn.example.com/logo.png');
  assert.equal(result.value?.manifest.tools?.length, 1);
  assert.equal(result.value?.manifest.tools?.[0].name, 'get_forecast');
  assert.deepEqual(result.value?.manifest.tools?.[0].inputSchema, {
    type: 'object',
    properties: { city: { type: 'string' } },
    required: ['city'],
  });
  assert.deepEqual(result.value?.manifest.requiredEnv, ['WEATHER_API_KEY']);
});

test('requires a name and a short description', () => {
  const result = validateMcpSubmission({ manifest: { tools: [] } });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('`name` is required')));
  assert.ok(result.errors.some((e) => e.includes('`shortDescription` is required')));
});

test('rejects secret values anywhere in the payload', () => {
  const result = validateMcpSubmission({
    ...validSubmission,
    manifest: {
      ...validSubmission.manifest,
      env: { STRIPE_SECRET_KEY: 'sk_live_51N9xK2eZvKYlo2Cxyz' },
    },
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.toLowerCase().includes('secret')));
});

test('rejects non http logo urls', () => {
  const result = validateMcpSubmission({ ...validSubmission, logoUrl: 'javascript:alert(1)' });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('logoUrl')));
});

test('derives slug, short description and tags when they are missing', () => {
  const result = validateMcpSubmission({
    name: 'Acme Weather Server',
    description: 'Does forecasts. Also does other things.',
    manifest: { tools: [] },
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.slug, 'acme-weather-server');
  assert.ok(result.value?.shortDescription.length <= 160);
  assert.ok(result.value?.tags.length > 0);
});

test('maps unknown categories to a valid Splice category', () => {
  const result = validateMcpSubmission({ ...validSubmission, category: 'Blockchain Vibes' });
  assert.equal(result.ok, true);
  assert.equal(result.value?.category, 'Developer Tools');
});

test('collects tools declared under capabilities', () => {
  const result = validateMcpSubmission({
    ...validSubmission,
    manifest: { capabilities: { tools: [{ name: 'ping', description: 'Ping' }] } },
  });
  assert.equal(result.ok, true);
  assert.equal(result.value?.manifest.tools?.[0].name, 'ping');
});

test('extracts JSON wrapped in markdown fences or prose', () => {
  const fenced = extractJsonObject('```json\n{"a":1}\n```');
  assert.equal(fenced.ok, true);

  const prose = extractJsonObject('Here you go:\n{"a":1}\nHope that helps!');
  assert.equal(prose.ok, true);

  const broken = extractJsonObject('not json at all');
  assert.equal(broken.ok, false);
});

test('slugify normalizes names into url safe slugs', () => {
  assert.equal(slugify('My Custom MCP!'), 'my-custom-mcp');
  assert.equal(slugify('  Weird__Name--Here '), 'weird-name-here');
});

test('the extraction prompt documents the required discovery work', () => {
  const prompt = buildMcpExtractionPrompt();
  for (const needle of [
    'Inspect',
    'tool',
    'input schema',
    'resources',
    'prompts',
    'transport',
    'environment variable',
    'dependencies',
    'repository URL',
    'documentation URL',
    'website URL',
    'logo',
    'use cases',
    'single valid JSON object',
    'Markdown code fences',
    'Never output API keys',
  ]) {
    assert.ok(
      prompt.toLowerCase().includes(needle.toLowerCase()),
      `prompt is missing guidance about: ${needle}`
    );
  }
});

test('accepts IDE mcpServers stdio config JSON', () => {
  const result = validateMcpSubmission({
    mcpServers: {
      'kilo-ui': {
        command: 'npx',
        args: ['-y', '@kilo-ui/cli', 'mcp'],
        env: { KILO_MCP_URL: '${KILO_MCP_URL}' },
      },
    },
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.name, 'kilo-ui');
  assert.equal(result.value?.slug, 'kilo-ui');
  assert.equal(result.value?.shortDescription, 'Model Context Protocol server: kilo-ui.');
  assert.deepEqual(result.value?.transports, ['stdio']);
  assert.equal(result.value?.manifest.command, 'npx');
  assert.deepEqual(result.value?.manifest.args, ['-y', '@kilo-ui/cli', 'mcp']);
  assert.deepEqual(result.value?.manifest.requiredEnv, ['KILO_MCP_URL']);
});

test('accepts IDE mcpServers HTTP config JSON', () => {
  const result = validateMcpSubmission({
    mcpServers: {
      'remote-docs': {
        url: 'https://docs.example.com/mcp',
        headers: { Authorization: '${DOCS_TOKEN}' },
      },
    },
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.name, 'remote-docs');
  assert.equal(result.value?.slug, 'remote-docs');
  assert.equal(result.value?.manifest.url, 'https://docs.example.com/mcp');
  assert.equal(result.value?.manifest.transport, 'streamable-http');
  assert.deepEqual(result.value?.transports, ['streamable-http']);
});

test('accepts VS Code servers config JSON', () => {
  const result = validateMcpSubmission({
    servers: {
      github: {
        type: 'stdio',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-github'],
        env: { GITHUB_PERSONAL_ACCESS_TOKEN: '${GITHUB_PERSONAL_ACCESS_TOKEN}' },
      },
    },
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.name, 'github');
  assert.equal(result.value?.slug, 'github');
  assert.equal(result.value?.manifest.command, 'npx');
  assert.deepEqual(result.value?.manifest.requiredEnv, ['GITHUB_PERSONAL_ACCESS_TOKEN']);
});

test('merges flat top-level MCP fields into manifest', () => {
  const result = validateMcpSubmission({
    name: 'Flat MCP',
    shortDescription: 'Server with fields at the top level.',
    command: 'node',
    args: ['dist/index.js'],
    url: 'https://flat.example.com/mcp',
    transport: 'streamable-http',
    env: { FLAT_KEY: '${FLAT_KEY}' },
    tools: [
      {
        name: 'flat_tool',
        description: 'Does a flat thing',
        inputSchema: { type: 'object', properties: {} },
      },
    ],
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.value?.manifest.command, 'node');
  assert.deepEqual(result.value?.manifest.args, ['dist/index.js']);
  assert.equal(result.value?.manifest.url, 'https://flat.example.com/mcp');
  assert.equal(result.value?.manifest.transport, 'streamable-http');
  assert.deepEqual(result.value?.manifest.requiredEnv, ['FLAT_KEY']);
  assert.equal(result.value?.manifest.tools?.length, 1);
  assert.equal(result.value?.manifest.tools?.[0].name, 'flat_tool');
});
