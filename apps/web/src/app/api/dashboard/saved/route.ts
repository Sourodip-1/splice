import { NextRequest, NextResponse } from 'next/server';
import { getUserSavedItems } from '@splice-mcp/store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const rawItems = await getUserSavedItems(session.id);
    const items = rawItems.map((row: any) => ({
      id: row.saveId || `${row.itemType}_${row.id}`,
      itemType: row.itemType,
      itemId: row.id,
      savedAt: row.savedAt,
      item: row,
    }));
    return NextResponse.json({ items });
  } catch (err: any) {
    console.error('Error listing saved items:', err);
    return NextResponse.json({ error: 'Failed to fetch saved items' }, { status: 500 });
  }
}

