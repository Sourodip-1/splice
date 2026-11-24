import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const user = await getServerSession();
    return NextResponse.json({ user });
  } catch (err: any) {
    return NextResponse.json({ user: null });
  }
}

