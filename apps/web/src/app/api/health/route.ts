import { NextResponse } from 'next/server';
import { getDb, listSpliceBundles, listCommunityMcps } from '@postpipe/splice-store';

export async function GET() {
  const startTime = Date.now();
  try {
    const sql = getDb();
    let dbStatus = 'disconnected';
    let dbTime = null;

    if (sql) {
      const ping = await sql`SELECT NOW() as now, current_database() as db`;
      dbStatus = 'connected';
      dbTime = ping[0]?.now;
    }

    const [bundles, community] = await Promise.all([
      listSpliceBundles(),
      listCommunityMcps(),
    ]);
    const durationMs = Date.now() - startTime;

    return NextResponse.json({
      status: 'ok',
      service: 'Splice by Postpipe',
      database: {
        provider: 'Neon Lakebase Postgres',
        status: dbStatus,
        branch: process.env.NEON_BRANCH || 'production',
        serverTime: dbTime,
      },
      catalog: {
        totalSplices: bundles.length,
        totalCommunity: community.length,
        totalAll: bundles.length + community.length,
      },
      bundles: {
        total: bundles.length,
        items: bundles.map(b => ({
          name: b.name,
          title: b.title,
          endpoints: b.endpoints.length,
          reductionPercent: b.metrics.reductionPercent,
        })),
      },
      community: {
        total: community.length,
        items: community.slice(0, 10).map(c => ({
          slug: c.slug,
          title: c.title,
          category: c.category,
          githubUrl: c.githubUrl,
        })),
      },
      latencyMs: durationMs,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        status: 'error',
        error: err.message,
      },
      { status: 500 }
    );
  }
}

