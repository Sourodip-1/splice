import { NextRequest, NextResponse } from 'next/server';
import { getUserMarketplaceMcps } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const mcps = await getUserMarketplaceMcps(session.id, true);
    return NextResponse.json({ mcps });
  } catch (err: any) {
    console.error('Error listing user mcps:', err);
    return NextResponse.json({ error: 'Failed to fetch user MCPs' }, { status: 500 });
  }
}

