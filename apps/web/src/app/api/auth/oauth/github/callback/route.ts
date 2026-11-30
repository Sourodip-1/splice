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
      `${baseUrl}/login?error=${encodeURIComponent(oauthError || 'GitHub OAuth authorization was cancelled.')}`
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

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('GitHub OAuth credentials are missing on the server.')}`
    );
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${baseUrl}/api/auth/oauth/github/callback`,
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Failed to exchange GitHub OAuth code.')}`
      );
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string; error_description?: string };
    if (!tokenData.access_token) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent(tokenData.error_description || 'GitHub access token missing.')}`
      );
    }

    const ghHeaders = {
      Authorization: `Bearer ${tokenData.access_token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Splice-by-Postpipe',
    };

    const userRes = await fetch('https://api.github.com/user', { headers: ghHeaders });
    if (!userRes.ok) {
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent('Failed to fetch GitHub profile.')}`
      );
    }

    const profile = (await userRes.json()) as {
      login: string;
      name?: string;
      email?: string;
      avatar_url?: string;
    };

    let email = (profile.email || '').trim().toLowerCase();
    if (!email) {
      const emailsRes = await fetch('https://api.github.com/user/emails', { headers: ghHeaders });
      if (emailsRes.ok) {
        const emails = (await emailsRes.json()) as Array<{
          email: string;
          primary: boolean;
          verified: boolean;
        }>;
        const primaryVerified =
          emails.find((e) => e.primary && e.verified) ||
          emails.find((e) => e.verified) ||
          emails[0];
        if (primaryVerified?.email) {
          email = primaryVerified.email.trim().toLowerCase();
        }
      }
    }

    if (!email) {
      email = `${profile.login}@users.noreply.github.com`;
    }

    const name = profile.name?.trim() || profile.login;
    const avatarUrl = profile.avatar_url || '';

    const dbUser = await upsertUser({
      email,
      name,
      avatarUrl,
      provider: 'github',
    });

    const user: AuthSessionUser = {
      id: dbUser?.id || `usr_${Date.now().toString(36)}`,
      email: dbUser?.email || email,
      name: dbUser?.name || name,
      avatarUrl: dbUser?.avatarUrl || avatarUrl,
      provider: 'github',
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
    console.error('[GitHub OAuth Callback] Error:', err);
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('GitHub sign-in failed. Please try again.')}`
    );
  }
}
