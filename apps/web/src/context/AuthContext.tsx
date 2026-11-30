'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { AuthSessionUser, SESSION_COOKIE_NAME } from '@/lib/auth-types';

interface AuthContextType {
  user: AuthSessionUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  loginWithGoogle: (customEmail?: string, customName?: string) => Promise<AuthSessionUser | null>;
  loginWithGithub: (customUsername?: string) => Promise<AuthSessionUser | null>;
  loginWithEmail: (email: string) => Promise<AuthSessionUser | null>;
  logout: () => Promise<void>;
  updateUser: (updatedFields: Partial<AuthSessionUser>) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync user state from cookies, localStorage, or backend
  const syncUserFromStorage = useCallback(() => {
    try {
      const match = document.cookie.match(new RegExp('(^| )' + SESSION_COOKIE_NAME + '=([^;]+)'));
      if (match && match[2]) {
        const parsed = JSON.parse(decodeURIComponent(match[2]));
        if (parsed?.id) {
          setUser(parsed);
          return parsed;
        }
      }

      const stored = localStorage.getItem('splice_user_session');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.id) {
          setUser(parsed);
          return parsed;
        }
      }
    } catch {
      // ignore parsing errors
    }
    return null;
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/session');
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          setUser(data.user);
          localStorage.setItem('splice_user_session', JSON.stringify(data.user));
          const sessionPayload = encodeURIComponent(JSON.stringify(data.user));
          document.cookie = `${SESSION_COOKIE_NAME}=${sessionPayload}; Path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
        } else {
          setUser(null);
          localStorage.removeItem('splice_user_session');
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const updateUser = useCallback((updatedFields: Partial<AuthSessionUser>) => {
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updatedFields };
      localStorage.setItem('splice_user_session', JSON.stringify(next));
      const sessionPayload = encodeURIComponent(JSON.stringify(next));
      document.cookie = `${SESSION_COOKIE_NAME}=${sessionPayload}; Path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
      window.dispatchEvent(new Event('splice_user_updated'));
      return next;
    });
  }, []);

  // Initial user read on mount
  useEffect(() => {
    const localUser = syncUserFromStorage();
    if (localUser) {
      setLoading(false);
    }

    // Verify with backend
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          localStorage.setItem('splice_user_session', JSON.stringify(data.user));
          const sessionPayload = encodeURIComponent(JSON.stringify(data.user));
          document.cookie = `${SESSION_COOKIE_NAME}=${sessionPayload}; Path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
        } else {
          setUser(null);
          localStorage.removeItem('splice_user_session');
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    // Listen for custom user update events across tabs / windows
    const handleUserUpdate = () => {
      syncUserFromStorage();
    };
    window.addEventListener('splice_user_updated', handleUserUpdate);
    window.addEventListener('storage', handleUserUpdate);

    return () => {
      window.removeEventListener('splice_user_updated', handleUserUpdate);
      window.removeEventListener('storage', handleUserUpdate);
    };
  }, [syncUserFromStorage]);

  const loginWithGoogle = useCallback(
    async (customEmail?: string, customName?: string) => {
      setLoading(true);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            provider: 'google',
            email: customEmail || 'developer@google.com',
            name: customName || (customEmail ? customEmail.split('@')[0] : 'Google Engineer'),
            avatarUrl: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
          }),
        });
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          localStorage.setItem('splice_user_session', JSON.stringify(data.user));
          window.dispatchEvent(new Event('splice_user_updated'));
          return data.user as AuthSessionUser;
        }
        return null;
      } catch (err) {
        console.error('Google login error:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const loginWithGithub = useCallback(async (customUsername?: string) => {
    setLoading(true);
    try {
      const username = customUsername || 'octocat-dev';
      const email = `${username}@users.noreply.github.com`;
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'github',
          email,
          name: username,
          avatarUrl: `https://github.com/${username}.png`,
        }),
      });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        localStorage.setItem('splice_user_session', JSON.stringify(data.user));
        window.dispatchEvent(new Event('splice_user_updated'));
        return data.user as AuthSessionUser;
      }
      return null;
    } catch (err) {
      console.error('GitHub login error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithEmail = useCallback(async (email: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'email',
          email,
          name: email.split('@')[0],
        }),
      });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        localStorage.setItem('splice_user_session', JSON.stringify(data.user));
        window.dispatchEvent(new Event('splice_user_updated'));
        return data.user as AuthSessionUser;
      }
      return null;
    } catch (err) {
      console.error('Email login error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      localStorage.removeItem('splice_user_session');
      document.cookie = `${SESSION_COOKIE_NAME}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
      window.dispatchEvent(new Event('splice_user_updated'));
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        loginWithGoogle,
        loginWithGithub,
        loginWithEmail,
        logout,
        updateUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
