import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURATED_APIS, ingestSpec } from './crawler.js';
import { compileToSplice, SpliceBundle } from '@postpipe/splice-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLES_DIR = path.resolve(__dirname, '../../bundles');

// Embedded high-fidelity fallback specs for immediate offline availability
const FALLBACK_SPECS: Record<string, any> = {
  stripe: {
    openapi: '3.0.0',
    info: {
      title: 'Stripe API',
      version: '2024-06-20',
      description: 'The Stripe REST API enables programmatic management of payments, customers, subscriptions, and payouts.',
    },
    servers: [{ url: 'https://api.stripe.com/v1' }],
    paths: {
      '/customers': {
        get: { operationId: 'listCustomers', summary: 'List all customers with pagination', tags: ['customers'], parameters: [{ name: 'limit', in: 'query', schema: { type: 'integer' } }, { name: 'email', in: 'query', schema: { type: 'string' } }] },
        post: { operationId: 'createCustomer', summary: 'Create a new customer profile', tags: ['customers'], parameters: [{ name: 'email', in: 'query', required: true, schema: { type: 'string' } }, { name: 'name', in: 'query', schema: { type: 'string' } }] },
      },
      '/customers/{id}': {
        get: { operationId: 'getCustomer', summary: 'Retrieve customer details by ID', tags: ['customers'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }] },
        delete: { operationId: 'deleteCustomer', summary: 'Permanently delete a customer record', tags: ['customers'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }] },
      },
      '/charges': {
        get: { operationId: 'listCharges', summary: 'List all payment charges', tags: ['charges'], parameters: [{ name: 'limit', in: 'query', schema: { type: 'integer' } }] },
        post: { operationId: 'createCharge', summary: 'Create a new payment charge', tags: ['charges'], parameters: [{ name: 'amount', in: 'query', required: true, schema: { type: 'integer' } }, { name: 'currency', in: 'query', required: true, schema: { type: 'string' } }, { name: 'customer', in: 'query', schema: { type: 'string' } }] },
      },
      '/invoices': {
        get: { operationId: 'listInvoices', summary: 'List all invoices', tags: ['invoices'], parameters: [{ name: 'customer', in: 'query', schema: { type: 'string' } }] },
        post: { operationId: 'createInvoice', summary: 'Draft a new customer invoice', tags: ['invoices'], parameters: [{ name: 'customer', in: 'query', required: true, schema: { type: 'string' } }] },
      },
      '/invoices/{id}/pay': {
        post: { operationId: 'payInvoice', summary: 'Pay or finalize an open invoice', tags: ['invoices'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }] },
      },
      '/refunds': {
        post: { operationId: 'createRefund', summary: 'Issue a partial or full refund for a charge', tags: ['refunds'], parameters: [{ name: 'charge', in: 'query', required: true, schema: { type: 'string' } }, { name: 'amount', in: 'query', schema: { type: 'integer' } }] },
      },
    },
  },
  github: {
    openapi: '3.0.0',
    info: {
      title: 'GitHub API',
      version: 'v3',
      description: 'Interact with GitHub repositories, pull requests, issues, and workflow runs.',
    },
    servers: [{ url: 'https://api.github.com' }],
    paths: {
      '/user': {
        get: { operationId: 'getAuthenticatedUser', summary: 'Get the currently authenticated user profile', tags: ['users'] },
      },
      '/user/repos': {
        get: { operationId: 'listUserRepos', summary: 'List repositories for the authenticated user', tags: ['repos'], parameters: [{ name: 'visibility', in: 'query', schema: { type: 'string' } }, { name: 'sort', in: 'query', schema: { type: 'string' } }] },
        post: { operationId: 'createRepo', summary: 'Create a new repository for the authenticated user', tags: ['repos'], parameters: [{ name: 'name', in: 'query', required: true, schema: { type: 'string' } }, { name: 'private', in: 'query', schema: { type: 'boolean' } }] },
      },
      '/repos/{owner}/{repo}/issues': {
        get: { operationId: 'listIssues', summary: 'List repository issues with filters', tags: ['issues'], parameters: [{ name: 'owner', in: 'path', required: true, schema: { type: 'string' } }, { name: 'repo', in: 'path', required: true, schema: { type: 'string' } }, { name: 'state', in: 'query', schema: { type: 'string' } }] },
        post: { operationId: 'createIssue', summary: 'Open a new issue in a repository', tags: ['issues'], parameters: [{ name: 'owner', in: 'path', required: true, schema: { type: 'string' } }, { name: 'repo', in: 'path', required: true, schema: { type: 'string' } }, { name: 'title', in: 'query', required: true, schema: { type: 'string' } }] },
      },
      '/repos/{owner}/{repo}/pulls': {
        get: { operationId: 'listPullRequests', summary: 'List pull requests for a repository', tags: ['pulls'], parameters: [{ name: 'owner', in: 'path', required: true, schema: { type: 'string' } }, { name: 'repo', in: 'path', required: true, schema: { type: 'string' } }] },
        post: { operationId: 'createPullRequest', summary: 'Create a new pull request', tags: ['pulls'], parameters: [{ name: 'owner', in: 'path', required: true, schema: { type: 'string' } }, { name: 'repo', in: 'path', required: true, schema: { type: 'string' } }, { name: 'title', in: 'query', required: true, schema: { type: 'string' } }, { name: 'head', in: 'query', required: true, schema: { type: 'string' } }, { name: 'base', in: 'query', required: true, schema: { type: 'string' } }] },
      },
    },
  },
  slack: {
    openapi: '3.0.0',
    info: {
      title: 'Slack Web API',
      version: '1.7.0',
      description: 'Send messages, manage channels, and interact with team members in Slack.',
    },
    servers: [{ url: 'https://slack.com/api' }],
    paths: {
      '/chat.postMessage': {
        post: { operationId: 'postChatMessage', summary: 'Post a message to a public or private Slack channel', tags: ['chat'], parameters: [{ name: 'channel', in: 'query', required: true, schema: { type: 'string' } }, { name: 'text', in: 'query', required: true, schema: { type: 'string' } }] },
      },
      '/conversations.list': {
        get: { operationId: 'listChannels', summary: 'List channels in the workspace', tags: ['conversations'], parameters: [{ name: 'types', in: 'query', schema: { type: 'string' } }, { name: 'limit', in: 'query', schema: { type: 'integer' } }] },
      },
      '/users.list': {
        get: { operationId: 'listUsers', summary: 'List all workspace users', tags: ['users'], parameters: [{ name: 'limit', in: 'query', schema: { type: 'integer' } }] },
      },
    },
  },
  resend: {
    openapi: '3.0.0',
    info: {
      title: 'Resend API',
      version: '1.0.0',
      description: 'Email delivery and transactional email API for modern developers.',
    },
    servers: [{ url: 'https://api.resend.com' }],
    paths: {
      '/emails': {
        post: { operationId: 'sendEmail', summary: 'Send a transactional email', tags: ['emails'], parameters: [{ name: 'from', in: 'query', required: true, schema: { type: 'string' } }, { name: 'to', in: 'query', required: true, schema: { type: 'string' } }, { name: 'subject', in: 'query', required: true, schema: { type: 'string' } }, { name: 'html', in: 'query', schema: { type: 'string' } }] },
        get: { operationId: 'getEmail', summary: 'Retrieve details of a sent email', tags: ['emails'], parameters: [{ name: 'email_id', in: 'query', required: true, schema: { type: 'string' } }] },
      },
      '/domains': {
        get: { operationId: 'listDomains', summary: 'List all verified sender domains', tags: ['domains'] },
        post: { operationId: 'createDomain', summary: 'Register a new sender domain', tags: ['domains'], parameters: [{ name: 'name', in: 'query', required: true, schema: { type: 'string' } }] },
      },
    },
  },
  httpbin: {
    openapi: '3.0.0',
    info: {
      title: 'HTTPBin Testing Engine',
      version: '0.9.2',
      description: 'HTTP request & response testing service for mock sandbox testing.',
    },
    servers: [{ url: 'https://httpbin.org' }],
    paths: {
      '/get': {
        get: { operationId: 'httpGet', summary: 'Returns GET request payload and headers', tags: ['methods'] },
      },
      '/post': {
        post: { operationId: 'httpPost', summary: 'Returns POST request body and form data', tags: ['methods'] },
      },
      '/status/{code}': {
        get: { operationId: 'returnStatus', summary: 'Returns given HTTP status code', tags: ['status'], parameters: [{ name: 'code', in: 'path', required: true, schema: { type: 'integer' } }] },
      },
    },
  },
};

export async function seedStore() {
  await fs.mkdir(BUNDLES_DIR, { recursive: true });
  console.log(`[Splice Store Seeder] Storing bundles in ${BUNDLES_DIR}`);

  const results: Array<{ name: string; title: string; endpoints: number; savedTokens: number; reduction: string }> = [];

  for (const target of CURATED_APIS) {
    let bundle = await ingestSpec(target);
    if (!bundle && FALLBACK_SPECS[target.name]) {
      console.log(`[Splice Store Seeder] Using high-fidelity embedded spec for ${target.name}...`);
      bundle = compileToSplice(FALLBACK_SPECS[target.name], target.name);
    }

    if (bundle) {
      const bundlePath = path.join(BUNDLES_DIR, `${bundle.name}.json`);
      await fs.writeFile(bundlePath, JSON.stringify(bundle, null, 2), 'utf-8');
      console.log(`✅ Saved ${bundle.name}.json (${bundle.endpoints.length} endpoints, ${bundle.metrics.reductionPercent}% reduction)`);
      results.push({
        name: bundle.name,
        title: bundle.title,
        endpoints: bundle.endpoints.length,
        savedTokens: bundle.metrics.savedTokens,
        reduction: `${bundle.metrics.reductionPercent}%`,
      });
    }
  }

  // Also seed resend
  if (FALLBACK_SPECS.resend) {
    const resendBundle = compileToSplice(FALLBACK_SPECS.resend, 'resend');
    await fs.writeFile(path.join(BUNDLES_DIR, `resend.json`), JSON.stringify(resendBundle, null, 2), 'utf-8');
    results.push({
      name: resendBundle.name,
      title: resendBundle.title,
      endpoints: resendBundle.endpoints.length,
      savedTokens: resendBundle.metrics.savedTokens,
      reduction: `${resendBundle.metrics.reductionPercent}%`,
    });
  }

  console.log('\n--- Splice Store Ingestion Summary ---');
  console.table(results);
}

// Auto-run if executed directly
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedStore().catch((err) => {
    console.error('Seed script error:', err);
    process.exit(1);
  });
}

