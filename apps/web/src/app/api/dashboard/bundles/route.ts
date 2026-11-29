import { NextRequest, NextResponse } from 'next/server';
import { getUserMarketplaceBundles } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const bundles = await getUserMarketplaceBundles(session.id, true);
    return NextResponse.json({ bundles });
  } catch (err: any) {
    console.error('Error listing user bundles:', err);
    return NextResponse.json({ error: 'Failed to fetch user bundles' }, { status: 500 });
  }
}

