import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin || 'https://splice.postpipe.in';
  const baseUrl = origin.replace(/\/$/, '');
  const redirectAfter = req.nextUrl.searchParams.get('redirect') || '/dashboard';

  if (!clientId) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env.')}`
    );
  }

  const state = crypto.randomBytes(24).toString('hex');
  const callbackUrl = `${baseUrl}/api/auth/oauth/google/callback`;

  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', callbackUrl);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('scope', 'openid email profile');
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('prompt', 'select_account');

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

