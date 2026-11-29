import { NextRequest, NextResponse } from 'next/server';
import { getUserSavedItems } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const items = await getUserSavedItems(session.id);
    return NextResponse.json({ items });
  } catch (err: any) {
    console.error('Error listing saved items:', err);
    return NextResponse.json({ error: 'Failed to fetch saved items' }, { status: 500 });
  }
}

