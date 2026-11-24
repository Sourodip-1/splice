import { NextRequest, NextResponse } from 'next/server';
import { createMarketplaceReport } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required to file reports' }, { status: 401 });
    }

    const { itemType, itemId, reason, details } = await req.json();

    if (!itemType || !itemId || !reason) {
      return NextResponse.json({ error: 'itemType, itemId, and reason are required' }, { status: 400 });
    }

    const created = await createMarketplaceReport(session.id, itemType, itemId, reason, details);
    if (!created) {
      return NextResponse.json({ error: 'Failed to record report' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Report submitted for administrative review' }, { status: 201 });
  } catch (err: any) {
    console.error('Error filing report:', err);
    return NextResponse.json({ error: 'Failed to submit report' }, { status: 500 });
  }
}

