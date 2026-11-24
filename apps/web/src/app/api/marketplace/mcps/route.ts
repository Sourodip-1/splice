import { NextRequest, NextResponse } from 'next/server';
import { listMarketplaceMcps, upsertMarketplaceMcp, logUserActivity } from '@postpipe/splice-store';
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

    const mcps = await listMarketplaceMcps({
      category,
      tag,
      search,
      sort,
      limit,
      offset,
      isPublicOnly: true,
    });

    return NextResponse.json({ mcps, total: mcps.length });
  } catch (err: any) {
    console.error('Error listing marketplace mcps:', err);
    return NextResponse.json({ error: 'Failed to fetch MCPs' }, { status: 500 });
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
      name,
      slug,
      shortDescription,
      description,
      logoUrl,
      websiteUrl,
      githubUrl,
      docsUrl,
      category,
      tags = [],
      searchKeywords = [],
      transports = ['stdio'],
      manifest = {},
      version = '1.0.0',
      isPublic = true,
      isDraft = false,
    } = body;

    if (!name || !shortDescription) {
      return NextResponse.json({ error: 'Name and short description are required' }, { status: 400 });
    }

    const cleanSlug = (slug || name)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/^-+|-+$/g, '');

    // Mandatory tags check
    const finalTags = Array.isArray(tags) && tags.length > 0 ? tags : [category ? category.toLowerCase() : 'developer-tools'];

    const mcp = await upsertMarketplaceMcp({
      userId: session.id,
      name: name.trim(),
      slug: cleanSlug,
      shortDescription: shortDescription.trim(),
      description: description || '',
      logoUrl: logoUrl || '',
      websiteUrl: websiteUrl || '',
      githubUrl: githubUrl || '',
      docsUrl: docsUrl || '',
      category: category || 'Developer Tools',
      tags: finalTags,
      searchKeywords: Array.isArray(searchKeywords) ? searchKeywords : [],
      transports: Array.isArray(transports) ? transports : ['stdio'],
      manifest: manifest || {},
      version: version || '1.0.0',
      isPublic: isPublic !== false,
      isDraft: Boolean(isDraft),
    });

    if (!mcp) {
      return NextResponse.json({ error: 'Failed to create MCP server' }, { status: 500 });
    }

    await logUserActivity(
      session.id,
      isDraft ? 'saved_draft_mcp' : 'published_mcp',
      'mcp',
      mcp.id,
      mcp.name,
      { slug: mcp.slug, version: mcp.version }
    );

    return NextResponse.json({ mcp }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating marketplace mcp:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}

