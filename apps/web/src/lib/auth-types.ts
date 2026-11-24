export const SESSION_COOKIE_NAME = 'splice_session';

export interface AuthSessionUser {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  provider: 'google' | 'github' | 'email';
}

