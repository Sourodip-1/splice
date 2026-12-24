import { NextRequest, NextResponse } from 'next/server';
import {
  getMarketplaceBundleByIdOrSlug,
  getMarketplaceMcpByIdOrSlug,
  upsertMarketplaceBundle,
  deleteMarketplaceBundle,
  getItemReviews,
  isItemSaved,
  incrementBundleViews,
  logUserActivity,
} from '@splice-mcp/store';
import { getServerSession } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const bundle = await getMarketplaceBundleByIdOrSlug(id);

    if (!bundle) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 });
    }

    const session = await getServerSession();
    if ((bundle.isDraft || !bundle.isPublic) && bundle.userId !== session?.id) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 });
    }

    incrementBundleViews(bundle.id);

    let saved = false;
    if (session?.id) {
      saved = await isItemSaved(session.id, 'bundle', bundle.id);
    }

    const reviews = await getItemReviews('bundle', bundle.id);
    const mcpSlugs = Array.isArray(bundle.mcps) ? bundle.mcps : [];
    const componentMcps = (
      await Promise.all(mcpSlugs.map((slug) => getMarketplaceMcpByIdOrSlug(slug)))
    ).filter((m): m is NonNullable<typeof m> => Boolean(m));

    return NextResponse.json({
      bundle,
      componentMcps,
      reviews,
      isSaved: saved,
    });
  } catch (err: any) {
    console.error('Error fetching marketplace bundle:', err);
    return NextResponse.json({ error: 'Failed to fetch bundle' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { id } = await params;
    const bundle = await getMarketplaceBundleByIdOrSlug(id);
    if (!bundle) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 });
    }

    if (bundle.userId !== session.id) {
      return NextResponse.json({ error: 'Unauthorized to delete this bundle' }, { status: 403 });
    }

    const deleted = await deleteMarketplaceBundle(bundle.id, session.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Failed to delete bundle' }, { status: 500 });
    }

    await logUserActivity(session.id, 'deleted_bundle', 'bundle', bundle.id, bundle.title);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Error deleting marketplace bundle:', err);
    return NextResponse.json({ error: 'Failed to delete bundle' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { id } = await params;
    const existing = await getMarketplaceBundleByIdOrSlug(id);
    if (!existing) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 });
    }

    if (existing.userId !== session.id) {
      return NextResponse.json({ error: 'Unauthorized to edit this bundle' }, { status: 403 });
    }

    const body = await req.json();
    const updated = await upsertMarketplaceBundle({
      ...existing,
      title: typeof body.title === 'string' && body.title.trim() ? body.title.trim() : existing.title,
      shortDescription:
        typeof body.shortDescription === 'string' ? body.shortDescription : existing.shortDescription,
      description: typeof body.description === 'string' ? body.description : existing.description,
      category: typeof body.category === 'string' && body.category ? body.category : existing.category,
      version: typeof body.version === 'string' && body.version ? body.version : existing.version,
      changelog: typeof body.changelog === 'string' ? body.changelog : existing.changelog,
      mcps: Array.isArray(body.mcps) ? body.mcps : existing.mcps,
      tools: Array.isArray(body.tools) ? body.tools : existing.tools,
      tags: Array.isArray(body.tags) ? body.tags : existing.tags,
      systemInstructions:
        typeof body.systemInstructions === 'string'
          ? body.systemInstructions
          : existing.systemInstructions,
      exampleUseCases: Array.isArray(body.exampleUseCases)
        ? body.exampleUseCases
        : existing.exampleUseCases,
      requiredEnv: Array.isArray(body.requiredEnv) ? body.requiredEnv : existing.requiredEnv,
      isPublic: typeof body.isPublic === 'boolean' ? body.isPublic : existing.isPublic,
      isDraft: typeof body.isDraft === 'boolean' ? body.isDraft : existing.isDraft,
      id: existing.id,
      userId: session.id,
      slug: existing.slug,
    });

    if (!updated) {
      return NextResponse.json({ error: 'Failed to update bundle' }, { status: 500 });
    }

    await logUserActivity(session.id, 'updated_bundle', 'bundle', updated.id, updated.title);

    return NextResponse.json({ success: true, bundle: updated });
  } catch (err: any) {
    console.error('Error updating marketplace bundle:', err);
    return NextResponse.json({ error: 'Failed to update bundle' }, { status: 500 });
  }
}

