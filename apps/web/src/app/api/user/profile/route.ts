import { NextRequest, NextResponse } from 'next/server';
import { getUserProfile, updateUserProfile } from '@postpipe/splice-store';
import { getServerSession, SESSION_COOKIE_NAME, AuthSessionUser } from '@/lib/auth';

function isImageUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    /^https?:\/\/.*\.(png|jpg|jpeg|webp|gif|svg)(\?.*)?$/i.test(trimmed) ||
    trimmed.includes('avatars.githubusercontent.com') ||
    trimmed.includes('googleusercontent.com') ||
    trimmed.includes('gravatar.com/avatar')
  );
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const profile = await getUserProfile(session.id);
    if (!profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    // Auto-migrate if avatarUrl is empty but bio holds an image URL
    if (!profile.avatarUrl && isImageUrl(profile.bio)) {
      profile.avatarUrl = profile.bio;
      profile.bio = '';
      await updateUserProfile(session.id, {
        avatarUrl: profile.avatarUrl,
        bio: '',
      });
    }

    return NextResponse.json({ profile });
  } catch (err: any) {
    console.error('Error fetching profile:', err);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await req.json();
    let { name, username, bio, avatarUrl } = body;

    // If avatarUrl was omitted or empty, but user pasted an image URL into bio
    if ((!avatarUrl || !avatarUrl.trim()) && isImageUrl(bio)) {
      avatarUrl = bio.trim();
      bio = '';
    }

    const updated = await updateUserProfile(session.id, {
      name: name?.trim(),
      username: username?.trim(),
      bio: bio?.trim(),
      avatarUrl: avatarUrl?.trim(),
    });

    if (!updated) {
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 400 });
    }

    // Create updated session payload
    const updatedSessionUser: AuthSessionUser = {
      id: session.id,
      email: session.email,
      name: updated.name || session.name,
      avatarUrl: updated.avatarUrl || '',
      provider: session.provider,
    };

    const sessionPayload = encodeURIComponent(JSON.stringify(updatedSessionUser));
    const response = NextResponse.json({
      profile: updated,
      user: updatedSessionUser,
      message: 'Profile updated successfully',
    });

    // Update session cookie across the site so server and client stay in sync
    response.cookies.set(SESSION_COOKIE_NAME, sessionPayload, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      sameSite: 'lax',
      httpOnly: false,
    });

    return response;
  } catch (err: any) {
    console.error('Error updating profile:', err);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
