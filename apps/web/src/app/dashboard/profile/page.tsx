'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Save, Check, RefreshCw, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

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

export default function ProfilePage() {
  const { user, updateUser, refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch('/api/user/profile');
        if (res.ok) {
          const data = await res.json();
          if (data.profile) {
            setName(data.profile.name || user?.name || '');
            setUsername(data.profile.username || '');
            
            // Auto-heal if bio contains an image URL and avatarUrl is empty
            const rawBio = data.profile.bio || '';
            let rawAvatar = data.profile.avatarUrl || user?.avatarUrl || '';
            if (!rawAvatar && isImageUrl(rawBio)) {
              rawAvatar = rawBio;
              setBio('');
            } else {
              setBio(rawBio);
            }
            setAvatarUrl(rawAvatar);
            setIsVerified(Boolean(data.profile.isVerified));
          }
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    }
    loadProfile();
  }, [user]);

  // Reset image error state whenever avatar URL changes
  useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  // Handle auto-detecting image URL typed/pasted into bio
  const handleBioChange = (val: string) => {
    setBio(val);
    if (isImageUrl(val) && !avatarUrl) {
      setAvatarUrl(val.trim());
      setBio('');
      setMessage('Detected image URL in bio — moved to Avatar Image URL!');
      setTimeout(() => setMessage(''), 4000);
    }
  };

  const handleUseGithubAvatar = () => {
    const handle = username.trim() || user?.name?.toLowerCase().replace(/\s+/g, '') || 'github';
    const ghUrl = `https://github.com/${handle}.png`;
    setAvatarUrl(ghUrl);
    setImageError(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');
    setErrorMessage('');

    let finalAvatar = avatarUrl.trim();
    let finalBio = bio.trim();

    // Auto-rescue: if avatar is blank but bio is an image URL
    if (!finalAvatar && isImageUrl(finalBio)) {
      finalAvatar = finalBio;
      finalBio = '';
      setAvatarUrl(finalAvatar);
      setBio(finalBio);
    }

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          username: username.trim().toLowerCase(),
          bio: finalBio,
          avatarUrl: finalAvatar,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        // Immediately sync globally with AuthContext across all tabs and header/sidebar
        updateUser({
          name: name.trim(),
          avatarUrl: finalAvatar,
        });
        await refreshUser();

        setMessage('Profile updated successfully! Picture synchronized.');
        setTimeout(() => setMessage(''), 4000);
      } else {
        const err = await res.json();
        setErrorMessage(err.error || 'Failed to update profile');
      }
    } catch {
      setErrorMessage('Network error updating profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Public Profile
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          This profile information is displayed publicly on your published MCP and Bundle listings.
        </p>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-6">
        {/* Top Avatar & Identity Card */}
        <div className="p-4 rounded-xl border border-achromatic-border bg-achromatic-bg/60 space-y-4">
          <div className="flex items-center gap-4">
            {/* Avatar Display Box */}
            <div className="relative w-16 h-16 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-center font-mono text-xl font-bold text-saffron shrink-0 overflow-hidden shadow-xs">
              {avatarUrl && !imageError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={name || 'Avatar'}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                name?.slice(0, 2).toUpperCase() || 'SP'
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-achromatic-ink truncate">
                  {name || user?.name || 'Developer'}
                </span>
                {isVerified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-saffron/40 bg-saffron/10 text-saffron text-[10px] font-mono shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
              <span className="text-xs font-mono text-achromatic-muted block mt-0.5 truncate">
                @{username || 'handle'}
              </span>
            </div>
          </div>

          {/* Direct Avatar Image URL controls */}
          <div className="pt-3 border-t border-achromatic-border/70 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <label htmlFor="avatar-url-input" className="text-achromatic-muted flex items-center gap-1.5">
                <LinkIcon className="w-3.5 h-3.5 text-saffron" />
                <span>Avatar Image URL</span>
              </label>
              <button
                type="button"
                onClick={handleUseGithubAvatar}
                className="text-[11px] font-mono text-saffron hover:underline cursor-pointer"
              >
                Use GitHub Avatar
              </button>
            </div>

            <input
              id="avatar-url-input"
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://avatars.githubusercontent.com/... or https://github.com/username.png"
              className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60"
            />
            {imageError && (
              <p className="text-[11px] font-mono text-amber-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Could not load image from this URL. Fallback initials shown.</span>
              </p>
            )}
          </div>
        </div>

        {/* Display Name */}
        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Display Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60"
            required
          />
        </div>

        {/* Username / Handle */}
        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Username / Handle
          </label>
          <div className="flex items-center">
            <span className="px-3 py-2.5 rounded-l-xl border border-r-0 border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-muted">
              @
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
              className="w-full p-2.5 rounded-r-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
              required
            />
          </div>
          <span className="text-[10px] font-mono text-achromatic-muted mt-1 block">
            Used for your public URL: /publishers/{username || 'handle'}
          </span>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Bio / Ecosystem Summary
          </label>
          <textarea
            value={bio}
            onChange={(e) => handleBioChange(e.target.value)}
            rows={3}
            placeholder="Tell developers about your MCP integrations, company, or tooling..."
            className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60 resize-none"
          />
        </div>

        {/* Feedback Messages */}
        {message && (
          <div className="text-xs font-mono text-emerald-500 flex items-center gap-1.5 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
            <Check className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {errorMessage && (
          <div className="text-xs font-mono text-red-500 flex items-center gap-1.5 bg-red-500/10 p-3 rounded-xl border border-red-500/30">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Save Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer disabled:opacity-50 shadow-xs"
          >
            {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSaving ? 'Saving Changes...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
