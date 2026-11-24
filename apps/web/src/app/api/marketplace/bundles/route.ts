import { NextRequest, NextResponse } from 'next/server';
import { listMarketplaceBundles, upsertMarketplaceBundle, logUserActivity } from '@postpipe/splice-store';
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
      mcps: Array.isArray(mcps) ? mcps : [],
      tools: Array.isArray(tools) ? tools : [],
      systemInstructions: systemInstructions || '',
      exampleUseCases: Array.isArray(exampleUseCases) ? exampleUseCases : [],
      requiredEnv: Array.isArray(requiredEnv) ? requiredEnv : [],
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

    return NextResponse.json({ bundle }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating marketplace bundle:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}

