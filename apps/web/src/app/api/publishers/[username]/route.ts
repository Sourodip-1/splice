import { NextRequest, NextResponse } from 'next/server';
import {
  getUserProfile,
  getUserMarketplaceMcps,
  getUserMarketplaceBundles,
} from '@postpipe/splice-store';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;
    const publisher = await getUserProfile(username);

    if (!publisher) {
      return NextResponse.json({ error: 'Publisher profile not found' }, { status: 404 });
    }

    // Fetch published public items only
    const [mcps, bundles] = await Promise.all([
      getUserMarketplaceMcps(publisher.id, false),
      getUserMarketplaceBundles(publisher.id, false),
    ]);

    // Calculate total ratings received
    let totalRatings = 0;
    let sumRating = 0;
    for (const m of mcps) {
      if (m.ratingCount > 0) {
        totalRatings += m.ratingCount;
        sumRating += m.ratingAvg * m.ratingCount;
      }
    }
    for (const b of bundles) {
      if (b.ratingCount > 0) {
        totalRatings += b.ratingCount;
        sumRating += b.ratingAvg * b.ratingCount;
      }
    }

    const averageRating = totalRatings > 0 ? Number((sumRating / totalRatings).toFixed(2)) : 0;

    return NextResponse.json({
      publisher: {
        id: publisher.id,
        username: publisher.username || publisher.name.toLowerCase().replace(/\s+/g, '-'),
        name: publisher.name,
        avatarUrl: publisher.avatarUrl || '',
        bio: publisher.bio || 'MCP developer & Splice ecosystem contributor.',
        isVerified: Boolean(publisher.isVerified),
        joinedDate: publisher.createdAt ? new Date(publisher.createdAt).toISOString() : new Date().toISOString(),
        stats: {
          publishedMcpsCount: mcps.length,
          publishedBundlesCount: bundles.length,
          totalRatings,
          averageRating,
        },
      },
      mcps,
      bundles,
    });
  } catch (err: any) {
    console.error('Error fetching publisher profile:', err);
    return NextResponse.json({ error: 'Failed to fetch publisher profile' }, { status: 500 });
  }
}

