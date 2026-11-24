import { NextRequest, NextResponse } from 'next/server';
import { addOrUpdateReview, deleteReview, logUserActivity } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required to post reviews' }, { status: 401 });
    }

    const { itemType, itemId, rating, review } = await req.json();

    if (!itemType || !itemId || !['mcp', 'bundle'].includes(itemType)) {
      return NextResponse.json({ error: 'Valid itemType and itemId are required' }, { status: 400 });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5 stars' }, { status: 400 });
    }

    const result = await addOrUpdateReview(session.id, itemType, itemId, numericRating, review);
    if (!result) {
      return NextResponse.json({ error: 'Failed to record review' }, { status: 500 });
    }

    await logUserActivity(
      session.id,
      'reviewed_item',
      itemType,
      itemId,
      undefined,
      { rating: numericRating }
    );

    return NextResponse.json({ review: result });
  } catch (err: any) {
    console.error('Error submitting review:', err);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const itemType = searchParams.get('itemType') as 'mcp' | 'bundle';
    const itemId = searchParams.get('itemId');

    if (!itemType || !itemId) {
      return NextResponse.json({ error: 'itemType and itemId are required' }, { status: 400 });
    }

    const deleted = await deleteReview(session.id, itemType, itemId);
    return NextResponse.json({ success: deleted });
  } catch (err: any) {
    console.error('Error deleting review:', err);
    return NextResponse.json({ error: 'Failed to delete review' }, { status: 500 });
  }
}

