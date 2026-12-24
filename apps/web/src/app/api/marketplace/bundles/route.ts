import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { listMarketplaceBundles, upsertMarketplaceBundle, logUserActivity } from '@splice-mcp/store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const tag = searchParams.get('tag') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = (searchParams.get('sort') as any) || 'popularity';
    const limit = parseInt(searchParams.get('limit') || '48', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    const bundles = await listMarketplaceBundles({
      category,
      tag,
      search,
      sort,
      limit,
      offset,
      isPublicOnly: true,
    });

    return NextResponse.json({ bundles, total: bundles.length });
  } catch (err: any) {
    console.error('Error listing marketplace bundles:', err);
    return NextResponse.json({ error: 'Failed to fetch Bundles' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      slug,
      shortDescription,
      description,
      logoUrl,
      category,
      tags = [],
      searchKeywords = [],
      mcps = [],
      tools = [],
      systemInstructions,
      exampleUseCases = [],
      requiredEnv = [],
      version = '1.0.0',
      changelog,
      forkedFromId,
      isPublic = true,
      isDraft = false,
    } = body;

    if (!title || !shortDescription) {
      return NextResponse.json({ error: 'Title and short description are required' }, { status: 400 });
    }

    const cleanSlug = (slug || title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/^-+|-+$/g, '');

    const finalTags = Array.isArray(tags) && tags.length > 0 ? tags : [category ? category.toLowerCase() : 'developer-tools'];

    // Env variables are stored as names only — never as values.
    const envNames = Array.isArray(requiredEnv)
      ? requiredEnv
          .map((v: unknown) => (typeof v === 'string' ? v.trim() : ''))
          .filter((v: string) => v.length > 0)
          .filter((v: string) => !v.includes('=') && !/^(sk-|ghp_|gho_|xox[baprs]-|AIza|Bearer\s)/i.test(v))
          .map((v: string) => v.toUpperCase().replace(/[^A-Z0-9_]/g, '_'))
      : [];

    const cleanMcps = Array.isArray(mcps)
      ? mcps
          .map((m: unknown) => (typeof m === 'string' ? m.trim().toLowerCase() : ''))
          .filter((m: string) => m.length > 0)
      : [];

    if (!isDraft && cleanMcps.length === 0) {
      return NextResponse.json(
        { error: 'Select at least one MCP server for this bundle.' },
        { status: 400 }
      );
    }

    const cleanTools = Array.isArray(tools) ? tools : [];

    const bundle = await upsertMarketplaceBundle({
      userId: session.id,
      title: title.trim(),
      slug: cleanSlug,
      shortDescription: shortDescription.trim(),
      description: description || '',
      logoUrl: logoUrl || '',
      category: category || 'Developer Tools',
      tags: finalTags,
      searchKeywords: Array.isArray(searchKeywords) ? searchKeywords : [],
      mcps: cleanMcps,
      tools: cleanTools,
      systemInstructions: systemInstructions || '',
      exampleUseCases: Array.isArray(exampleUseCases) ? exampleUseCases : [],
      requiredEnv: envNames,
      version: version || '1.0.0',
      changelog: changelog || 'Initial release',
      forkedFromId: forkedFromId || undefined,
      isPublic: isPublic !== false,
      isDraft: Boolean(isDraft),
    });

    if (!bundle) {
      return NextResponse.json({ error: 'Failed to create bundle' }, { status: 500 });
    }

    await logUserActivity(
      session.id,
      isDraft ? 'saved_draft_bundle' : 'published_bundle',
      'bundle',
      bundle.id,
      bundle.title,
      { slug: bundle.slug, mcps: bundle.mcps }
    );

    revalidatePath('/cowork');

    const bundleSlug = bundle.slug || bundle.id;
    const cliInjection = {
      addCommand: `npx @splice-mcp/splice add ${bundleSlug}`,
      runCommand: `npx @splice-mcp/splice run ${bundleSlug}`,
      mcpJson: {
        mcpServers: {
          [bundleSlug]: {
            command: 'npx',
            args: ['-y', '@splice-mcp/splice', 'run', bundleSlug],
          },
        },
      },
    };

    return NextResponse.json({ bundle, cliInjection }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating marketplace bundle:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}

