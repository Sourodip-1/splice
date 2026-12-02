import { NextRequest, NextResponse } from 'next/server';
import {
  listSpliceBundles,
  listCommunityMcps,
  listMarketplaceMcps,
} from '@splice-mcp/store';

interface CatalogEntry {
  slug: string;
  title: string;
  description: string;
  toolCount: number;
}

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const cleanPrompt = prompt.trim();

    // 1. Build the catalog from actual database records
    const [marketplaceMcps, compiledBundles, community] = await Promise.all([
      listMarketplaceMcps({ isPublicOnly: true, limit: 500 }),
      listSpliceBundles(),
      listCommunityMcps(),
    ]);

    const catalog = new Map<string, CatalogEntry>();

    for (const m of marketplaceMcps) {
      const slug = m.slug.toLowerCase().replace(/^[@/]/, '');
      const manifest = m.manifest || {};
      const toolCount = Array.isArray(manifest.tools)
        ? manifest.tools.length
        : Array.isArray(manifest.capabilities?.tools)
          ? manifest.capabilities.tools.length
          : 0;
      catalog.set(slug, {
        slug,
        title: m.name,
        description: (m.shortDescription || m.description || '').slice(0, 220),
        toolCount,
      });
    }

    for (const b of compiledBundles) {
      const slug = b.name.toLowerCase().replace(/^[@/]/, '');
      if (!catalog.has(slug)) {
        catalog.set(slug, {
          slug,
          title: b.title || slug,
          description: (b.description || '').slice(0, 220),
          toolCount: b.endpoints?.length || b.metrics?.endpointCount || 0,
        });
      }
    }

    for (const c of community) {
      const slug = c.slug.toLowerCase().replace(/^[@/]/, '');
      if (!catalog.has(slug)) {
        catalog.set(slug, {
          slug,
          title: c.title || slug,
          description: (c.description || '').slice(0, 220),
          toolCount: 0,
        });
      }
    }

    if (catalog.size === 0) {
      return NextResponse.json(
        { error: 'The MCP catalog is empty, so no bundle can be synthesized.' },
        { status: 409 }
      );
    }

    const catalogEntries = Array.from(catalog.values());
    const availableSlugs = new Set(catalogEntries.map((c) => c.slug));

    // Give the model the real catalog so it can only pick servers that exist.
    const catalogSample = catalogEntries
      .slice(0, 250)
      .map((c) => `- ${c.slug}: ${c.title}${c.description ? ` — ${c.description}` : ''} (${c.toolCount} tools)`)
      .join('\n');

    const systemPrompt = `You are an expert Autonomous Multi-Tool Agent Architect for Splice (Model Context Protocol).
Analyze the developer's goal and design a CoWork bundle that combines existing MCP servers from the Splice catalog.

Catalog of published MCP servers (use these slugs exactly, do not invent new ones):
${catalogSample}

Instructions:
1. Select 1 to 4 slugs from the catalog above that best satisfy the developer's intent. Use the exact slug strings.
2. Generate an inspiring Title.
3. Generate a clean URL slug derived from the title (lowercase, dashes).
4. Write a concise 1-2 sentence short description.
5. Write a detailed description of what the bundle accomplishes.
6. Provide system instructions guiding an AI agent to use Code Mode (search, describe, execute) across the selected servers in 1 turn.
7. Provide 2-3 sample autonomous capabilities the agent can execute.
8. Identify the environment variables required by the selected MCPs. Only list variable NAMES, never values. Use an empty array when none are required.

Respond ONLY with valid JSON matching this exact structure:
{
  "title": string,
  "slug": string,
  "mcps": string[],
  "shortDescription": string,
  "description": string,
  "systemInstructions": string,
  "sampleCapabilities": string[],
  "requiredEnv": string[]
}`;

    // 2. Call Mistral NIM Model
    const nvidiaKey = (process.env.NVIDIA_MISTRAL_KEY || process.env.NVIDIA_API_KEY || '').trim();
    if (!nvidiaKey) {
      return NextResponse.json(
        {
          error:
            'AI bundle synthesis is not configured on this deployment (NVIDIA_MISTRAL_KEY is missing). Select the MCPs manually instead.',
        },
        { status: 503 }
      );
    }

    const nvidiaUrl = `${process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1'}/chat/completions`;
    const targetModel =
      process.env.NVIDIA_MODEL_SYNTHESIZE ||
      process.env.NVIDIA_MODEL_MISTRAL ||
      'mistralai/mistral-large-4-1t-a52b';

    let synthesis: any = null;
    let rawContent = '';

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
          max_tokens: Number(process.env.NVIDIA_MISTRAL_MAX_TOKENS || 3000),
          reasoning_effort: process.env.NVIDIA_REASONING_EFFORT || 'low',
        }),
        signal: AbortSignal.timeout(Number(process.env.NVIDIA_MISTRAL_TIMEOUT_MS || 240000)),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error('[Synthesize API] upstream error', response.status, detail.slice(0, 500));
        return NextResponse.json(
          { error: `Mistral request failed with status ${response.status}. Please retry.` },
          { status: 502 }
        );
      }

      const aiJson = await response.json();
      const content = aiJson?.choices?.[0]?.message?.content;
      const reasoning = aiJson?.choices?.[0]?.message?.reasoning_content;
      rawContent = Array.isArray(content)
        ? content.map((part: any) => (typeof part === 'string' ? part : part?.text || '')).join('')
        : typeof content === 'string' && content.trim()
          ? content
          : typeof reasoning === 'string'
            ? reasoning
            : '';
    } catch (err: any) {
      console.error('[Synthesize API] Mistral NIM call failed or timed out:', err?.message);
      return NextResponse.json(
        { error: `Could not reach the Mistral model: ${err?.message || 'network error'}. Please retry.` },
        { status: 502 }
      );
    }

    const match = rawContent.match(/\{[\s\S]*\}/);
    if (!match) {
      return NextResponse.json(
        { error: 'Mistral did not return a JSON bundle. Please retry.' },
        { status: 502 }
      );
    }

    try {
      synthesis = JSON.parse(match[0]);
    } catch {
      return NextResponse.json(
        { error: 'Mistral returned malformed JSON. Please retry.' },
        { status: 502 }
      );
    }

    // 3. Keep only slugs that really exist in the catalog
    const requested = Array.isArray(synthesis.mcps) ? synthesis.mcps : [];
    synthesis.mcps = requested
      .map((s: unknown) => String(s).toLowerCase().trim().replace(/^[@/]/, ''))
      .filter((s: string) => availableSlugs.has(s))
      .slice(0, 4);

    if (synthesis.mcps.length === 0) {
      return NextResponse.json(
        {
          error:
            'Mistral did not select any MCP that exists in the Splice catalog. Please retry or pick MCPs manually.',
        },
        { status: 502 }
      );
    }

    // Required env names are resolved from the real catalog entries
    const requiredEnv = new Set<string>();
    for (const entry of synthesis.mcps) {
      const record = marketplaceMcps.find((m) => m.slug === entry);
      const manifest: any = record?.manifest || {};
      const names = [
        ...(Array.isArray(manifest?.auth?.requiredEnv) ? manifest.auth.requiredEnv : []),
        ...(Array.isArray(manifest?.requiredEnv) ? manifest.requiredEnv : []),
      ];
      for (const name of names) {
        if (typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(name.trim())) {
          requiredEnv.add(name.trim().toUpperCase());
        }
      }
    }
    synthesis.requiredEnv = Array.from(requiredEnv);

    return NextResponse.json({ success: true, bundle: synthesis });
  } catch (err: any) {
    console.error('[Synthesize API] Error:', err);
    return NextResponse.json({ error: err.message || 'Synthesis failed' }, { status: 500 });
  }
}
