import { NextRequest, NextResponse } from 'next/server';
import { getUserReviews } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const reviews = await getUserReviews(session.id);
    return NextResponse.json({ reviews });
  } catch (err: any) {
    console.error('Error listing user reviews:', err);
    return NextResponse.json({ error: 'Failed to fetch user reviews' }, { status: 500 });
  }
}

