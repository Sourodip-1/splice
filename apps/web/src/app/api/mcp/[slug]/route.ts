import { NextRequest, NextResponse } from 'next/server';
import { getSpliceBundle } from '@postpipe/splice-store';
import { SpliceRuntime } from '@postpipe/splice-core';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const bundle = await getSpliceBundle(slug);
  if (!bundle) {
    return NextResponse.json({ error: `Splice '${slug}' not found` }, { status: 404 });
  }

  const runtime = new SpliceRuntime(bundle);
  const toolsRes = await runtime.handleMcpRequest({ method: 'tools/list' });
  return NextResponse.json(toolsRes.result);
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const bundle = await getSpliceBundle(slug);
  if (!bundle) {
    return NextResponse.json({ error: `Splice '${slug}' not found` }, { status: 404 });
  }

  try {
    const rpc = await req.json();
    const runtime = new SpliceRuntime(bundle);

    // Extract authorization from request headers or query params
    const authHeader = req.headers.get('authorization');
    const tokenQuery = req.nextUrl.searchParams.get('token');
    const apiKey = authHeader ? authHeader.replace(/^Bearer\s+/i, '') : (tokenQuery || undefined);

    const headers: Record<string, string> = {};
    if (authHeader) {
      headers['Authorization'] = authHeader;
    } else if (tokenQuery) {
      headers['Authorization'] = `Bearer ${tokenQuery}`;
    }

    // Execute request with attached auth credentials
    const response = await runtime.handleMcpRequest(rpc, { apiKey, headers });

    return NextResponse.json({
      jsonrpc: '2.0',
      id: rpc.id || null,
      ...response,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        error: { code: -32700, message: `Parse error: ${err.message}` },
      },
      { status: 400 }
    );
  }
}

