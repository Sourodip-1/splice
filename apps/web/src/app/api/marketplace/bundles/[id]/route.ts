import { NextRequest, NextResponse } from 'next/server';
import {
  getMarketplaceBundleByIdOrSlug,
  deleteMarketplaceBundle,
  getItemReviews,
  isItemSaved,
  incrementBundleViews,
  logUserActivity,
} from '@postpipe/splice-store';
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

    incrementBundleViews(bundle.id);

    const session = await getServerSession();
    let saved = false;
    if (session?.id) {
      saved = await isItemSaved(session.id, 'bundle', bundle.id);
    }

    const reviews = await getItemReviews('bundle', bundle.id);

    return NextResponse.json({
      bundle,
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

