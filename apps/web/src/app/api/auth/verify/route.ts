import { NextRequest, NextResponse } from 'next/server';
import { upsertUser } from '@splice-mcp/store';
import { SESSION_COOKIE_NAME, AuthSessionUser } from '@/lib/auth-types';
import { verifyEmailVerificationToken } from '@/lib/email-verification';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') || '';
  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin || 'http://localhost:3000';
  const baseUrl = origin.replace(/\/$/, '');

  const payload = verifyEmailVerificationToken(token);
  if (!payload) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Verification link is invalid or expired. Please request a new one.')}`
    );
  }

  try {
    const dbUser = await upsertUser({
      email: payload.email,
      name: payload.name,
      provider: 'email',
    });

    const user: AuthSessionUser = {
      id: dbUser?.id || `usr_${Date.now().toString(36)}`,
      email: dbUser?.email || payload.email,
      name: dbUser?.name || payload.name,
      avatarUrl: dbUser?.avatarUrl || '',
      provider: 'email',
    };

    const targetPath = payload.redirect.startsWith('/') ? payload.redirect : '/dashboard';
    const response = NextResponse.redirect(`${baseUrl}${targetPath}`);

    response.cookies.set(SESSION_COOKIE_NAME, encodeURIComponent(JSON.stringify(user)), {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
      sameSite: 'lax',
      httpOnly: false,
    });

    return response;
  } catch (err: any) {
    console.error('[Auth Verify] Error:', err);
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent('Failed to complete verification. Please try again.')}`
    );
  }
}
