'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Save, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ThemedSelect } from '@/components/ui/themed-select';

export default function SettingsPage() {
  const { user } = useAuth();
  const [role, setRole] = useState('Full-Stack Engineer');
  const [locale, setLocale] = useState('en');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/user/preferences');
        if (res.ok) {
          const data = await res.json();
          if (data.preferences) {
            setRole(data.preferences.role || 'Full-Stack Engineer');
            setLocale(data.preferences.locale || 'en');
          }
        }
      } catch (err) {
        console.error('Failed to load preferences:', err);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/user/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, locale }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert('Failed to save settings');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          Workspace Settings
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Configure preferences, localization, and developer defaults.
        </p>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-5">
        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Account Email
          </label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg/50 text-xs font-mono text-achromatic-muted cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Default Engineering Role
          </label>
          <ThemedSelect
            value={role}
            onChange={setRole}
            options={[
              { value: 'Full-Stack Engineer', label: 'Full-Stack Engineer' },
              { value: 'AI Systems Engineer', label: 'AI Systems Engineer' },
              { value: 'DevOps / SRE', label: 'DevOps / SRE' },
              { value: 'Security Researcher', label: 'Security Researcher' },
              { value: 'Engineering Lead', label: 'Engineering Lead' },
              { value: 'Indie Developer / Founder', label: 'Indie Developer / Founder' },
            ]}
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
            Region &amp; Language Preference
          </label>
          <ThemedSelect
            value={locale}
            onChange={setLocale}
            options={[
              { value: 'en', label: 'English (US)' },
              { value: 'es', label: 'Español' },
              { value: 'ja', label: '日本語 (Japanese)' },
              { value: 'de', label: 'Deutsch (German)' },
              { value: 'fr', label: 'Français (French)' },
            ]}
          />
        </div>

        {saved && (
          <div className="text-xs font-mono text-emerald-500 flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            <span>Settings saved successfully!</span>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}

