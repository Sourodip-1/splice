import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin || 'https://splice.postpipe.in';
  const baseUrl = origin.replace(/\/$/, '');
  const redirectAfter = req.nextUrl.searchParams.get('redirect') || '/dashboard';

  if (!clientId) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('GitHub OAuth is not configured yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to .env.')}`
    );
  }

  const state = crypto.randomBytes(24).toString('hex');
  const callbackUrl = `${baseUrl}/api/auth/oauth/github/callback`;

  const authUrl = new URL('https://github.com/login/oauth/authorize');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', callbackUrl);
  authUrl.searchParams.set('scope', 'read:user user:email');
  authUrl.searchParams.set('state', state);

  const response = NextResponse.redirect(authUrl.toString());
  response.cookies.set(
    'splice_oauth_state',
    JSON.stringify({ state, redirect: redirectAfter.startsWith('/') ? redirectAfter : '/dashboard' }),
    {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 10,
    }
  );

  return response;
}

