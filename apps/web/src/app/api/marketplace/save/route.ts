import { NextRequest, NextResponse } from 'next/server';
import { toggleSaveItem, logUserActivity } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required to save items' }, { status: 401 });
    }

    const { itemType, itemId } = await req.json();
    if (!itemType || !itemId || !['mcp', 'bundle'].includes(itemType)) {
      return NextResponse.json({ error: 'Valid itemType and itemId are required' }, { status: 400 });
    }

    const result = await toggleSaveItem(session.id, itemType, itemId);

    await logUserActivity(
      session.id,
      result.saved ? 'saved_item' : 'unsaved_item',
      itemType,
      itemId
    );

    return NextResponse.json(result);
  } catch (err: any) {
    console.error('Error toggling save item:', err);
    return NextResponse.json({ error: 'Failed to toggle save' }, { status: 500 });
  }
}

