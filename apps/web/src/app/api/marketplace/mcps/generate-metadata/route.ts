import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    const { name, rawInput, tools = [] } = await req.json();

    const nvidiaKey = (process.env.NVIDIA_MISTRAL_KEY || process.env.NVIDIA_API_KEY || '').trim();
    const nvidiaUrl = `${process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1'}/chat/completions`;
    const targetModel = process.env.NVIDIA_MODEL_MISTRAL || 'mistralai/mistral-large-4-1t-a52b';

    const systemPrompt = `You are the Splice MCP Catalog Metadata Architect.
A developer is registering their Model Context Protocol (MCP) server. Analyze the provided tool definitions, server name, or source description and generate clean, standardized marketplace metadata.

Categories to choose from:
- Developer Tools
- DevOps & Cloud
- Security & Auth
- Databases
- Communication
- AI & ML
- Productivity
- Monitoring

Return ONLY a valid JSON object matching this exact schema:
{
  "name": string (clean title, e.g. "Docker Container Manager"),
  "shortDescription": string (1-2 sentences summarizing capabilities, under 160 characters),
  "description": string (detailed overview of tools, workflows, and benefits, in markdown),
  "category": string (one of the categories above),
  "tags": string[] (3-6 lower-case tags, e.g. ["docker", "containers", "devops", "infrastructure"]),
  "searchKeywords": string[] (4-8 keywords for indexing)
}`;

    const userPrompt = `Server Name / Input:
Name: ${name || 'Unknown'}
Raw Info: ${typeof rawInput === 'string' ? rawInput.slice(0, 3000) : JSON.stringify(rawInput).slice(0, 3000)}
Exposed Tools: ${JSON.stringify(tools).slice(0, 2000)}`;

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
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.2,
            max_tokens: 1000,
          }),
          signal: AbortSignal.timeout(15000),
        });

        if (response.ok) {
          const completion = await response.json();
          let rawContent = completion.choices?.[0]?.message?.content || '{}';
          rawContent = rawContent.replace(/```json/gi, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(rawContent);
          return NextResponse.json(parsed);
        }
      } catch (aiErr) {
        console.warn('Mistral metadata generation failed, falling back:', aiErr);
      }
    }

    // Fallback heuristic if API unavailable
    const fallbackName = name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Custom MCP Server';
    return NextResponse.json({
      name: fallbackName,
      shortDescription: `Model Context Protocol server for ${name || 'developer workflows'}.`,
      description: `Optimized Model Context Protocol server exposing verified tools and schemas for AI coding agents in Cursor, Claude Desktop, Google Antigravity, and VS Code.`,
      category: 'Developer Tools',
      tags: [(name || 'tools').toLowerCase(), 'mcp', 'agent'],
      searchKeywords: [name || 'mcp', 'tools', 'schema'],
    });
  } catch (err: any) {
    console.error('Error generating MCP metadata:', err);
    return NextResponse.json({ error: 'Failed to generate metadata' }, { status: 500 });
  }
}

