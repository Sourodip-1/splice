import { NextRequest, NextResponse } from 'next/server';
import {
  getMarketplaceMcpByIdOrSlug,
  deleteMarketplaceMcp,
  getItemReviews,
  isItemSaved,
  incrementMcpViews,
  logUserActivity,
} from '@postpipe/splice-store';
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

    // Increment view count asynchronously
    incrementMcpViews(mcp.id);

    const session = await getServerSession();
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

