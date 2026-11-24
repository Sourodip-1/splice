import { cookies } from 'next/headers';
import { getUserByEmail, getUserById, upsertUser, DbUser } from '@postpipe/splice-store';
import { SESSION_COOKIE_NAME, AuthSessionUser } from './auth-types';

export * from './auth-types';

export async function getServerSession(): Promise<AuthSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    if (!sessionCookie || !sessionCookie.value) return null;

    const data = JSON.parse(decodeURIComponent(sessionCookie.value));
    if (!data.id) return null;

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
