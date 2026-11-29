'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Star,
  Cpu,
  Layers,
  Calendar,
  Bookmark,
  ArrowLeft,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { MarketplaceMcpCard } from '@/components/marketplace/MarketplaceMcpCard';
import { MarketplaceBundleCard } from '@/components/marketplace/MarketplaceBundleCard';
import { SpliceLoader } from '@/components/SpliceLoader';
import type { DbMarketplaceMcp, DbMarketplaceBundle } from '@postpipe/splice-store';

interface PublisherPageProps {
  params: Promise<{ username: string }>;
}

export default function PublisherProfilePage({ params }: PublisherPageProps) {
  const { username } = use(params);

  const [profile, setProfile] = useState<any>(null);
  const [mcps, setMcps] = useState<DbMarketplaceMcp[]>([]);
  const [bundles, setBundles] = useState<DbMarketplaceBundle[]>([]);
  const [activeTab, setActiveTab] = useState<'mcps' | 'bundles'>('mcps');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPublisher() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/publishers/${encodeURIComponent(username)}`);
        if (res.ok) {
          const data = await res.json();
          setProfile(data.publisher);
          setMcps(data.mcps || []);
          setBundles(data.bundles || []);
          if (data.mcps?.length === 0 && data.bundles?.length > 0) {
            setActiveTab('bundles');
          }
        } else {
          setError('Publisher not found.');
        }
      } catch (err) {
        setError('Network error loading publisher profile.');
      } finally {
        setIsLoading(false);
      }
    }
    loadPublisher();
  }, [username]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <SpliceLoader className="w-12 h-12" />
          <p className="font-mono text-xs text-achromatic-muted">Loading publisher profile...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-4">
          <h2 className="font-editorial text-2xl text-achromatic-ink">Publisher Not Found</h2>
          <p className="font-sans text-xs text-achromatic-muted">{error || 'No publisher profile exists for this handle.'}</p>
          <Link
            href="/cowork"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Marketplace</span>
          </Link>
        </div>
      </div>
    );
  }

  const stats = profile.stats || {};

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="pb-6 border-b border-achromatic-border">
          <Link
            href="/cowork"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Marketplace</span>
            <span>/</span>
            <span className="text-achromatic-ink font-semibold">@{profile.username}</span>
          </Link>
        </div>

        {/* Profile Card Header */}
        <div className="py-8 border-b border-achromatic-border flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-2xl border border-achromatic-border bg-achromatic-surface flex items-center justify-center shrink-0 font-mono text-2xl font-bold text-saffron shadow-sm">
              {profile.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                profile.name?.slice(0, 2).toUpperCase() || 'SP'
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-mono text-2xl sm:text-3xl font-bold text-achromatic-ink">
                  {profile.name}
                </h1>
                {profile.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-saffron/40 bg-saffron/10 text-saffron text-[11px] font-mono">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              <div className="text-xs font-mono text-achromatic-muted mt-0.5">
                @{profile.username}
              </div>

              <p className="font-sans text-xs sm:text-sm text-achromatic-ink mt-3 max-w-xl leading-relaxed">
                {profile.bio || 'MCP developer & Splice ecosystem contributor.'}
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-achromatic-muted mt-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Joined {new Date(profile.joinedDate).toLocaleDateString()}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3 min-w-[240px]">
            <div className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-center">
              <span className="text-[11px] font-mono text-achromatic-muted block">MCPs</span>
              <strong className="text-base font-mono font-bold text-achromatic-ink">
                {stats.publishedMcpsCount || mcps.length}
              </strong>
            </div>

            <div className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-center">
              <span className="text-[11px] font-mono text-achromatic-muted block">Bundles</span>
              <strong className="text-base font-mono font-bold text-achromatic-ink">
                {stats.publishedBundlesCount || bundles.length}
              </strong>
            </div>

            <div className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-center">
              <span className="text-[11px] font-mono text-achromatic-muted block">Rating</span>
              <strong className="text-base font-mono font-bold text-amber-500 flex items-center justify-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                {(stats.averageRating || 5.0).toFixed(1)}
              </strong>
            </div>

            <div className="p-3 rounded-xl border border-achromatic-border bg-achromatic-surface text-center">
              <span className="text-[11px] font-mono text-achromatic-muted block">Reviews</span>
              <strong className="text-base font-mono font-bold text-achromatic-ink">
                {stats.totalRatings || 0}
              </strong>
            </div>
          </div>
        </div>

        {/* Tabs for Published Works */}
        <div className="flex items-center gap-2 border-b border-achromatic-border mt-8">
          <button
            type="button"
            onClick={() => setActiveTab('mcps')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium border-b-2 transition cursor-pointer -mb-[1px] ${
              activeTab === 'mcps'
                ? 'border-saffron text-saffron'
                : 'border-transparent text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Published MCPs ({mcps.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bundles')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium border-b-2 transition cursor-pointer -mb-[1px] ${
              activeTab === 'bundles'
                ? 'border-saffron text-saffron'
                : 'border-transparent text-achromatic-muted hover:text-achromatic-ink'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Published Bundles ({bundles.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {activeTab === 'mcps' && (
            mcps.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border text-xs font-mono text-achromatic-muted">
                This publisher has not published any public MCP servers yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {mcps.map((mcp) => (
                  <MarketplaceMcpCard key={mcp.id} mcp={mcp} />
                ))}
              </div>
            )
          )}

          {activeTab === 'bundles' && (
            bundles.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border text-xs font-mono text-achromatic-muted">
                This publisher has not published any public Splice Bundles yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {bundles.map((bundle) => (
                  <MarketplaceBundleCard key={bundle.id} bundle={bundle} />
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

