import { NextRequest, NextResponse } from 'next/server';
import { upsertUser } from '@postpipe/splice-store';
import { SESSION_COOKIE_NAME, AuthSessionUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { provider = 'email', email, name, avatarUrl } = body;

    let userEmail = (email || '').trim().toLowerCase();
    let userName = (name || '').trim();
    let userAvatar = avatarUrl || '';

    if (provider === 'google') {
      if (!userEmail) userEmail = 'developer@gmail.com';
      if (!userName) userName = userEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());
      if (!userAvatar) {
        userAvatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(userEmail)}`;
      }
    } else if (provider === 'github') {
      if (!userEmail) userEmail = 'octocat@github.com';
      if (!userName) userName = userEmail.split('@')[0];
      if (!userAvatar) {
        userAvatar = `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(userEmail)}`;
      }
    } else {
      if (!userEmail) {
        return NextResponse.json({ error: 'Email is required' }, { status: 400 });
      }
      if (!userName) {
        userName = userEmail.split('@')[0];
      }
    }

    const dbUser = await upsertUser({
      email: userEmail,
      name: userName,
      avatarUrl: userAvatar,
      provider: provider as 'google' | 'github' | 'email',
    });

    const user: AuthSessionUser = {
      id: dbUser?.id || `usr_${Date.now().toString(36)}`,
      email: dbUser?.email || userEmail,
      name: dbUser?.name || userName,
      avatarUrl: dbUser?.avatarUrl || userAvatar,
      provider: (dbUser?.provider as any) || provider,
    };

    const sessionPayload = encodeURIComponent(JSON.stringify(user));
    const response = NextResponse.json({ user });

    // Set cookie valid across whole domain
    response.cookies.set(SESSION_COOKIE_NAME, sessionPayload, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      sameSite: 'lax',
      httpOnly: false, // Accessible to client-side JS for instant sync
    });

    return response;
  } catch (err: any) {
    console.error('[Auth API] Login error:', err);
    return NextResponse.json({ error: err.message || 'Authentication failed' }, { status: 500 });
  }
}
