import { NextResponse } from 'next/server';
import { getDb } from '@splice-mcp/store';

export async function GET() {
  const startTime = Date.now();
  try {
    const sql = getDb();
    let dbStatus = 'disconnected';
    let dbTime = null;
    let totalSplices = 0;
    let totalCommunity = 0;

    if (sql) {
      const [ping, spliceCount, commCount] = await Promise.all([
        sql`SELECT NOW() as now`,
        sql`SELECT COUNT(*)::int as count FROM splices`,
        sql`SELECT COUNT(*)::int as count FROM community_mcps`,
      ]);
      dbStatus = 'connected';
      dbTime = ping[0]?.now || null;
      totalSplices = Number(spliceCount[0]?.count || 0);
      totalCommunity = Number(commCount[0]?.count || 0);
    }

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
        totalSplices,
        totalCommunity,
        totalAll: totalSplices + totalCommunity,
      },
      latencyMs: Date.now() - startTime,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        status: 'error',
        error: err?.message || 'Health check failed',
      },
      { status: 500 }
    );
  }
}
