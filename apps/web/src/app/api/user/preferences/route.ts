import { NextRequest, NextResponse } from 'next/server';
import { getUserPreferences, upsertUserPreferences, setUserOnboarded } from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const preferences = await getUserPreferences(session.id);
    return NextResponse.json({ preferences });
  } catch (err: any) {
    console.error('Error fetching user preferences:', err);
    return NextResponse.json({ error: 'Failed to fetch preferences' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await req.json();
    const { role, environments, goals, categories, locale } = body;

    const prefs = await upsertUserPreferences(session.id, {
      role,
      environments,
      goals,
      categories,
      locale,
    });

    // Mark user as onboarded
    await setUserOnboarded(session.id, true);

    return NextResponse.json({ preferences: prefs, success: true });
  } catch (err: any) {
    console.error('Error updating user preferences:', err);
    return NextResponse.json({ error: 'Failed to save preferences' }, { status: 500 });
  }
}
