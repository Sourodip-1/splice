import { NextRequest, NextResponse } from 'next/server';
import { forkMarketplaceBundle, logUserActivity } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required to fork bundles' }, { status: 401 });
    }

    const { id } = await params;
    const forked = await forkMarketplaceBundle(id, session.id);

    if (!forked) {
      return NextResponse.json({ error: 'Failed to fork bundle or source not found' }, { status: 404 });
    }

    await logUserActivity(
      session.id,
      'forked_bundle',
      'bundle',
      forked.id,
      forked.title,
      { sourceId: id, newSlug: forked.slug }
    );

    return NextResponse.json({ bundle: forked }, { status: 201 });
  } catch (err: any) {
    console.error('Error forking bundle:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}

