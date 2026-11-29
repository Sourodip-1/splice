import { NextRequest, NextResponse } from 'next/server';
import {
  getUserDashboardStats,
  getUserMarketplaceMcps,
  getUserMarketplaceBundles,
  getUserProfile,
} from '@postpipe/splice-store';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const [stats, mcps, bundles, profile] = await Promise.all([
      getUserDashboardStats(session.id),
      getUserMarketplaceMcps(session.id, true),
      getUserMarketplaceBundles(session.id, true),
      getUserProfile(session.id),
    ]);

    return NextResponse.json({
      stats,
      mcps: mcps.slice(0, 5),
      bundles: bundles.slice(0, 5),
      profile,
    });
  } catch (err: any) {
    console.error('Error fetching dashboard stats:', err);
    return NextResponse.json({ error: 'Failed to fetch dashboard stats' }, { status: 500 });
  }
}

