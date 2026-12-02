import { NextRequest, NextResponse } from 'next/server';
import {
  getMarketplaceMcpByIdOrSlug,
  upsertMarketplaceMcp,
  deleteMarketplaceMcp,
  getItemReviews,
  isItemSaved,
  incrementMcpViews,
  logUserActivity,
} from '@splice-mcp/store';
import { getServerSession } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const mcp = await getMarketplaceMcpByIdOrSlug(slug);

    if (!mcp) {
      return NextResponse.json({ error: 'MCP server not found' }, { status: 404 });
    }

    const session = await getServerSession();
    if ((mcp.isDraft || !mcp.isPublic) && mcp.userId !== session?.id) {
      return NextResponse.json({ error: 'MCP server not found' }, { status: 404 });
    }

    // Increment view count asynchronously
    incrementMcpViews(mcp.id);

    let saved = false;
    if (session?.id) {
      saved = await isItemSaved(session.id, 'mcp', mcp.id);
    }

    const reviews = await getItemReviews('mcp', mcp.id);

    return NextResponse.json({
      mcp,
      reviews,
      isSaved: saved,
    });
  } catch (err: any) {
    console.error('Error fetching marketplace mcp:', err);
    return NextResponse.json({ error: 'Failed to fetch MCP' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { slug } = await params;
    const mcp = await getMarketplaceMcpByIdOrSlug(slug);
    if (!mcp) {
      return NextResponse.json({ error: 'MCP not found' }, { status: 404 });
    }

    // Enforce ownership: only owner can delete
    if (mcp.userId !== session.id) {
      return NextResponse.json({ error: 'Unauthorized to delete this MCP' }, { status: 403 });
    }

    const deleted = await deleteMarketplaceMcp(mcp.id, session.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Failed to delete MCP' }, { status: 500 });
    }

    await logUserActivity(session.id, 'deleted_mcp', 'mcp', mcp.id, mcp.name);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Error deleting marketplace mcp:', err);
    return NextResponse.json({ error: 'Failed to delete MCP' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { slug } = await params;
    const existing = await getMarketplaceMcpByIdOrSlug(slug);
    if (!existing) {
      return NextResponse.json({ error: 'MCP not found' }, { status: 404 });
    }

    if (existing.userId !== session.id) {
      return NextResponse.json({ error: 'Unauthorized to edit this MCP' }, { status: 403 });
    }

    const body = await req.json();
    const updated = await upsertMarketplaceMcp({
      ...existing,
      name: typeof body.name === 'string' && body.name.trim() ? body.name.trim() : existing.name,
      shortDescription:
        typeof body.shortDescription === 'string' ? body.shortDescription : existing.shortDescription,
      description: typeof body.description === 'string' ? body.description : existing.description,
      category: typeof body.category === 'string' && body.category ? body.category : existing.category,
      version: typeof body.version === 'string' && body.version ? body.version : existing.version,
      logoUrl: typeof body.logoUrl === 'string' ? body.logoUrl : existing.logoUrl,
      websiteUrl: typeof body.websiteUrl === 'string' ? body.websiteUrl : existing.websiteUrl,
      githubUrl: typeof body.githubUrl === 'string' ? body.githubUrl : existing.githubUrl,
      docsUrl: typeof body.docsUrl === 'string' ? body.docsUrl : existing.docsUrl,
      tags: Array.isArray(body.tags) ? body.tags : existing.tags,
      transports: Array.isArray(body.transports) ? body.transports : existing.transports,
      manifest: body.manifest && typeof body.manifest === 'object' ? body.manifest : existing.manifest,
      isPublic: typeof body.isPublic === 'boolean' ? body.isPublic : existing.isPublic,
      isDraft: typeof body.isDraft === 'boolean' ? body.isDraft : existing.isDraft,
      id: existing.id,
      userId: session.id,
      slug: existing.slug,
    });

    if (!updated) {
      return NextResponse.json({ error: 'Failed to update MCP' }, { status: 500 });
    }

    await logUserActivity(session.id, 'updated_mcp', 'mcp', updated.id, updated.name);

    return NextResponse.json({ success: true, mcp: updated });
  } catch (err: any) {
    console.error('Error updating marketplace mcp:', err);
    return NextResponse.json({ error: 'Failed to update MCP' }, { status: 500 });
  }
}

