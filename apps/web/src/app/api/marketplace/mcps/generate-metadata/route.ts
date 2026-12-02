import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth';
import {
  extractJsonObject,
  validateMcpSubmission,
  MCP_CATEGORY_OPTIONS,
  MCP_TRANSPORT_OPTIONS,
} from '@/lib/mcp-submission';

const SYSTEM_PROMPT = `You convert an MCP server specification into a Splice marketplace submission.
Reply with ONE JSON object and nothing else — no prose, no markdown fences.

Top-level keys: name, slug, version, shortDescription, description, category, tags[], transports[], logoUrl?, websiteUrl?, githubUrl?, docsUrl?, manifest.
manifest keys: transport, command?, args[]?, url, env{}, requiredEnv[], tools[], resources[], prompts[], dependencies[], exampleUseCases[].
Each tool: { name, description, inputSchema } — copy every tool from the input exactly, including its full input schema.
category must be exactly one of: ${MCP_CATEGORY_OPTIONS.join(', ')}.
transports must be a subset of: ${MCP_TRANSPORT_OPTIONS.join(', ')}.
Preserve the server name, version, URLs, transport, command, args, env variable names and every tool from the input.
env values must be variable names or \${VARIABLE_NAME} placeholders — never a secret value.
Omit logoUrl / websiteUrl / githubUrl / docsUrl entirely when the input has no such URL. Never invent a URL.
Use [] for empty lists.`;

function readCompletionContent(payload: any): string {
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content === 'string' && content.trim()) return content;
  if (Array.isArray(content)) {
    const joined = content
      .map((part: any) => (typeof part === 'string' ? part : part?.text || ''))
      .join('');
    if (joined.trim()) return joined;
  }
  // Reasoning models can spend the whole budget on reasoning tokens.
  const reasoning = payload?.choices?.[0]?.message?.reasoning_content;
  if (typeof reasoning === 'string' && reasoning.trim()) return reasoning;
  return '';
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await req.json();
    const rawInput = typeof body?.rawInput === 'string' ? body.rawInput : '';
    const tools = Array.isArray(body?.tools) ? body.tools : [];
    const name = typeof body?.name === 'string' ? body.name : '';

    if (!rawInput.trim() && tools.length === 0) {
      return NextResponse.json(
        { error: 'Paste the MCP JSON before generating metadata.' },
        { status: 400 }
      );
    }

    const nvidiaKey = (process.env.NVIDIA_MISTRAL_KEY || process.env.NVIDIA_API_KEY || '').trim();
    if (!nvidiaKey) {
      return NextResponse.json(
        {
          error:
            'AI generation is not configured on this deployment (NVIDIA_MISTRAL_KEY is missing). Paste the JSON manually instead.',
        },
        { status: 503 }
      );
    }

    const nvidiaUrl = `${process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1'}/chat/completions`;
    const targetModel =
      process.env.NVIDIA_MODEL_METADATA ||
      process.env.NVIDIA_MODEL_MISTRAL ||
      'mistralai/mistral-large-4-1t-a52b';

    const userPrompt = `Server name: ${name || 'unknown'}

Raw MCP specification:
${rawInput.slice(0, 8000)}`;

    let completion: any;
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
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.1,
          max_tokens: Number(process.env.NVIDIA_MISTRAL_MAX_TOKENS || 3000),
          reasoning_effort: process.env.NVIDIA_REASONING_EFFORT || 'low',
        }),
        signal: AbortSignal.timeout(Number(process.env.NVIDIA_MISTRAL_TIMEOUT_MS || 240000)),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error('[generate-metadata] upstream error', response.status, detail.slice(0, 500));
        return NextResponse.json(
          {
            error: `Mistral request failed with status ${response.status}. Please retry.`,
          },
          { status: 502 }
        );
      }

      completion = await response.json();
    } catch (err: any) {
      console.error('[generate-metadata] upstream call failed:', err?.message);
      return NextResponse.json(
        {
          error: `Could not reach the Mistral model: ${err?.message || 'network error'}. Please retry.`,
        },
        { status: 502 }
      );
    }

    const rawContent = readCompletionContent(completion);
    if (!rawContent.trim()) {
      return NextResponse.json(
        { error: 'Mistral returned an empty response. Please retry.' },
        { status: 502 }
      );
    }

    const extracted = extractJsonObject(rawContent);
    if (!extracted.ok) {
      return NextResponse.json(
        {
          error: extracted.error,
          raw: rawContent.slice(0, 2000),
        },
        { status: 502 }
      );
    }

    const validation = validateMcpSubmission(extracted.value);
    if (!validation.ok || !validation.value) {
      return NextResponse.json(
        {
          error:
            'Mistral returned a response that does not match the Splice submission schema. Please retry or fix the JSON manually.',
          details: validation.errors,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      submission: validation.value,
      warnings: validation.warnings,
    });
  } catch (err: any) {
    console.error('Error generating MCP metadata:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to generate metadata' },
      { status: 500 }
    );
  }
}
