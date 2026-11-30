import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      error:
        'Direct unverified login is disabled. Sign in via Google, GitHub, or email verification (/api/auth/send-verification).',
    },
    { status: 403 }
  );
}
