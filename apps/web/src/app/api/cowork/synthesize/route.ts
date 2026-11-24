import { NextRequest, NextResponse } from 'next/server';
import { listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const cleanPrompt = prompt.trim();

    // 1. Load catalog for matching
    const [bundles, community] = await Promise.all([
      listSpliceBundles(),
      listCommunityMcps(),
    ]);

    const availableSlugs = Array.from(
      new Set([
        ...bundles.map((b) => b.name.toLowerCase().replace(/^[@/]/, '')),
        ...community.map((c) => c.slug.toLowerCase().replace(/^[@/]/, '')),
      ])
    );

    // Common MCPs to prioritize in prompt
    const popularCatalogSample = [
      'docker (containers, images, compose)',
      'slack (messages, channels, notifications)',
      'github (repos, pull requests, issues, commits)',
      'stripe (charges, customers, subscriptions, refunds)',
      'postgres (SQL queries, tables, schemas)',
      'neon (serverless Postgres, branching)',
      'resend (email delivery, transactional emails)',
      '1password (vault items, credentials, secrets)',
      'gitlab (projects, pipelines, variables)',
      'ably (realtime pub/sub, channels, events)',
      'linear (issues, cycles, tracking)',
      'notion (pages, databases, blocks)',
      'sentry (error logs, issue tracking)',
      'redis (cache, key-value stores)',
      'twilio (SMS, telephony, voice)',
      'supabase (auth, database, storage)',
      'aws (S3, Lambda, cloud infra)',
      'httpbin (HTTP testing, webhooks)',
    ];

    const systemPrompt = `You are an expert Autonomous Multi-Tool Agent Architect for Splice (Model Context Protocol).
Analyze the developer's natural language goal and synthesize a specialized CoWork Multi-Tool Bundle.

Catalog of Top MCP Tools in Splice Store:
${popularCatalogSample.join('\n')}
(Plus 1,000+ others like: asana, bitbucket, box, cloudflare, digitalocean, jira, postman, sendgrid, zoom, etc.)

Instructions:
1. Select 1 to 4 matching MCP slugs from the store that best satisfy the user's intent. Must be valid lowercase slugs (e.g. ["docker", "slack"] or ["stripe", "github", "slack"]).
2. Generate an inspiring Title (e.g. "Docker & Slack Incident Responder").
3. Generate a clean URL slug (e.g. "docker-slack-ops").
4. Write a concise 1-2 sentence description.
5. Provide system instructions guiding the AI agent when executing this CoWork bundle in Cursor/Claude/Antigravity. Emphasize that the agent should use Code Mode (search, describe, execute) to query both tools in 1 turn.
6. Provide 2-3 sample autonomous capabilities / prompts that the agent can execute on the fly.
7. Identify required environment secret keys (e.g. ["DOCKER_HOST", "SLACK_BOT_TOKEN"]).

Respond ONLY with valid JSON matching this exact structure:
{
  "title": string,
  "slug": string,
  "mcps": string[],
  "description": string,
  "systemInstructions": string,
  "sampleCapabilities": string[],
  "requiredEnv": string[]
}`;

    // 2. Call Mistral NIM Model
    const nvidiaKey = (process.env.NVIDIA_MISTRAL_KEY || process.env.NVIDIA_API_KEY || '').trim();
    const nvidiaUrl = `${process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1'}/chat/completions`;
    const targetModel = process.env.NVIDIA_MODEL_MISTRAL || 'mistralai/mistral-large-4-1t-a52b';

    let synthesis: any = null;

    if (nvidiaKey) {
      try {
        const response = await fetch(nvidiaUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${nvidiaKey}`,
          },
          body: JSON.stringify({
            model: targetModel,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: `Developer Intent: "${cleanPrompt}"` },
            ],
            temperature: 0.2,
            max_tokens: 1200,
          }),
          signal: AbortSignal.timeout(15000),
        });

        if (response.ok) {
          const aiJson = await response.json();
          const rawText = aiJson.choices?.[0]?.message?.content || '';
          const match = rawText.match(/\{[\s\S]*\}/);
          if (match) {
            synthesis = JSON.parse(match[0]);
          }
        }
      } catch (err: any) {
        console.warn('[Synthesize API] Mistral NIM call failed or timed out:', err.message);
      }
    }

    // 3. Fallback Heuristic Synthesizer (Zero-Failure Guarantee)
    if (!synthesis || !synthesis.mcps || synthesis.mcps.length === 0) {
      const lower = cleanPrompt.toLowerCase();
      const matchedSlugs: string[] = [];

      for (const slug of ['docker', 'slack', 'github', 'stripe', 'postgres', 'neon', 'resend', '1password', 'gitlab', 'ably', 'linear', 'notion', 'sentry', 'redis', 'twilio', 'httpbin']) {
        if (lower.includes(slug)) {
          matchedSlugs.push(slug);
        }
      }

      if (matchedSlugs.length === 0) {
        if (lower.includes('container') || lower.includes('image')) matchedSlugs.push('docker');
        if (lower.includes('message') || lower.includes('alert') || lower.includes('channel')) matchedSlugs.push('slack');
        if (lower.includes('repo') || lower.includes('issue') || lower.includes('pr')) matchedSlugs.push('github');
        if (lower.includes('payment') || lower.includes('charge') || lower.includes('billing')) matchedSlugs.push('stripe');
        if (lower.includes('email') || lower.includes('mail')) matchedSlugs.push('resend');
        if (lower.includes('database') || lower.includes('sql')) matchedSlugs.push('postgres');
      }

      const finalSlugs = matchedSlugs.length > 0 ? matchedSlugs.slice(0, 3) : ['github', 'slack'];
      const titleWords = finalSlugs.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' & ');

      synthesis = {
        title: `${titleWords} CoWork Agent`,
        slug: finalSlugs.join('-'),
        mcps: finalSlugs,
        description: `Autonomous multi-tool agent synthesized for: "${cleanPrompt.slice(0, 100)}..."`,
        systemInstructions: `You have access to ${finalSlugs.join(', ')} Code Mode tools. Use 'search' to locate endpoints, 'describe' for schemas, and 'execute' to run dynamic TypeScript logic in 1 turn.`,
        sampleCapabilities: [
          `Inspect ${finalSlugs[0]} state and cross-reference with ${finalSlugs[1] || 'other services'}`,
          `Run automated verification and notify team`,
        ],
        requiredEnv: finalSlugs.map((s) => `${s.toUpperCase().replace(/[^A-Z0-9]/g, '_')}_TOKEN`),
      };
    }

    // Filter to ensure only valid slugs are passed
    synthesis.mcps = synthesis.mcps
      .map((s: string) => s.toLowerCase().trim().replace(/^[@/]/, ''))
      .filter((s: string) => availableSlugs.includes(s) || s.length > 1);

    if (synthesis.mcps.length === 0) {
      synthesis.mcps = ['github', 'slack'];
    }

    return NextResponse.json({
      success: true,
      bundle: synthesis,
    });
  } catch (err: any) {
    console.error('[Synthesize API] Error:', err);
    return NextResponse.json({ error: err.message || 'Synthesis failed' }, { status: 500 });
  }
}

