import { NextRequest, NextResponse } from 'next/server';
import { upsertUser } from '@splice-mcp/store';
import { SESSION_COOKIE_NAME, AuthSessionUser } from '@/lib/auth-types';

export async function GET(req: NextRequest) {
  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin || 'http://localhost:3000';
  const baseUrl = origin.replace(/\/$/, '');

  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const oauthError = req.nextUrl.searchParams.get('error');

  if (oauthError || !code || !state) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent(oauthError || 'Google OAuth authorization was cancelled.')}`
    );
  }

  let savedState = '';
  let redirectAfter = '/dashboard';
  try {
    const rawCookie = req.cookies.get('splice_oauth_state')?.value;
    if (rawCookie) {
      const parsed = JSON.parse(rawCookie);
      savedState = parsed.state || '';
      if (typeof parsed.redirect === 'string' && parsed.redirect.startsWith('/')) {
        redirectAfter = parsed.redirect;
      }
    }
  } catch {
    // ignore
  }

  if (!savedState || savedState !== state) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Invalid OAuth state. Please try again.')}`
    );
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Google OAuth credentials are missing on the server.')}`
    );
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${baseUrl}/api/auth/oauth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Failed to exchange Google OAuth code.')}`
      );
    }

    const tokens = (await tokenRes.json()) as { access_token?: string };
    if (!tokens.access_token) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Google access token missing.')}`
      );
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Failed to fetch Google user profile.')}`
      );
    }

    const profile = (await userRes.json()) as {
      email?: string;
      name?: string;
      picture?: string;
    };

    const email = (profile.email || '').trim().toLowerCase();
    if (!email) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Google account did not return an email address.')}`
      );
    }

    const name = profile.name?.trim() || email.split('@')[0];
    const avatarUrl = profile.picture || '';

    const dbUser = await upsertUser({
      email,
      name,
      avatarUrl,
      provider: 'google',
    });

    const user: AuthSessionUser = {
      id: dbUser?.id || `usr_${Date.now().toString(36)}`,
      email: dbUser?.email || email,
      name: dbUser?.name || name,
      avatarUrl: dbUser?.avatarUrl || avatarUrl,
      provider: 'google',
    };

    const response = NextResponse.redirect(`${baseUrl}${redirectAfter}`);
    response.cookies.delete('splice_oauth_state');
    response.cookies.set(SESSION_COOKIE_NAME, encodeURIComponent(JSON.stringify(user)), {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
      sameSite: 'lax',
      httpOnly: false,
    });
    return response;
  } catch (err: any) {
    console.error('[Google OAuth Callback] Error:', err);
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Google sign-in failed. Please try again.')}`
    );
  }
}
