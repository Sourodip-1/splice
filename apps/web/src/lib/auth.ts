import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { NextResponse } from 'next/server';
import { getUserById } from '@splice-mcp/store';
import { SESSION_COOKIE_NAME, AuthSessionUser } from './auth-types';

export * from './auth-types';

export const SESSION_SIG_COOKIE_NAME = 'splice_auth_sig';

function getSessionSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.RESEND_API_KEY ||
    process.env.DATABASE_URL ||
    'splice-dev-session-secret'
  );
}

export function signSessionUserId(userId: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(userId).digest('base64url');
}

export function verifySessionSignature(userId: string, signature?: string): boolean {
  if (!userId || !signature) return false;
  const expected = signSessionUserId(userId);
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
}

export function attachSessionCookies(response: NextResponse, user: AuthSessionUser): void {
  const isProd = process.env.NODE_ENV === 'production';
  const maxAge = 60 * 60 * 24 * 30;

  response.cookies.set(SESSION_COOKIE_NAME, encodeURIComponent(JSON.stringify(user)), {
    path: '/',
    maxAge,
    sameSite: 'lax',
    secure: isProd,
    httpOnly: false,
  });

  response.cookies.set(SESSION_SIG_COOKIE_NAME, signSessionUserId(user.id), {
    path: '/',
    maxAge,
    sameSite: 'lax',
    secure: isProd,
    httpOnly: true,
  });
}

export async function getServerSession(): Promise<AuthSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    const sigCookie = cookieStore.get(SESSION_SIG_COOKIE_NAME);
    if (!sessionCookie?.value || !sigCookie?.value) return null;

    const data = JSON.parse(decodeURIComponent(sessionCookie.value));
    if (!data?.id || !verifySessionSignature(String(data.id), sigCookie.value)) {
      return null;
    }

    try {
      const dbUser = await getUserById(data.id);
      if (dbUser) {
        return {
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name || data.name,
          avatarUrl: dbUser.avatarUrl || (dbUser as any).avatar_url || data.avatarUrl || '',
          provider: data.provider || 'email',
        };
      }
    } catch {
      // Fallback to verified cookie payload if DB query encounters transient error
    }

    return {
      id: data.id,
      email: data.email,
      name: data.name,
      avatarUrl: data.avatarUrl || '',
      provider: data.provider || 'email',
    };
  } catch {
    return null;
  }
}
