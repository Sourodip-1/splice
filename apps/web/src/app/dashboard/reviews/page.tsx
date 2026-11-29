'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, Trash2, ExternalLink } from 'lucide-react';
import { SpliceLoader } from '@/components/SpliceLoader';
import type { DbReview } from '@postpipe/splice-store';

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState<DbReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadReviews = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard/reviews');
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
      }
    } catch (err) {
      console.error('Failed to load user reviews:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async (review: any) => {
    if (!confirm('Are you sure you want to remove your review?')) return;
    try {
      const res = await fetch(`/api/marketplace/review?reviewId=${review.id}&itemType=${review.itemType}&itemId=${review.itemId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReviews((prev) => prev.filter((r) => r.id !== review.id));
      }
    } catch (err) {
      console.error('Failed to delete review:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-achromatic-border">
        <h1 className="font-editorial text-3xl text-achromatic-ink font-normal tracking-tight">
          My Reviews &amp; Ratings
        </h1>
        <p className="font-sans text-xs text-achromatic-muted mt-1">
          Track and manage your published feedback across the Splice ecosystem.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3.5">
          <SpliceLoader className="w-10 h-10" />
          <p className="text-xs font-mono text-achromatic-muted">Loading your reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-achromatic-border space-y-3">
          <MessageSquare className="w-8 h-8 mx-auto text-achromatic-muted" />
          <p className="font-mono text-xs text-achromatic-muted">You have not posted any ratings or reviews yet.</p>
          <Link
            href="/cowork"
            className="text-xs font-mono text-saffron underline hover:no-underline font-semibold"
          >
            Explore MCP servers and Bundles to share feedback
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded border border-achromatic-border bg-achromatic-bg text-xs font-mono font-bold text-saffron">
                    Score: {rev.rating} / 5
                  </span>
                  <span className="text-[10px] font-mono text-achromatic-muted">
                    {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : 'Recent'}
                  </span>
                </div>

                {(rev.review || (rev as any).comment) && (
                  <p className="font-sans text-xs text-achromatic-ink leading-relaxed">
                    &ldquo;{rev.review || (rev as any).comment}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDelete(rev)}
                  className="p-2 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-red-500 hover:bg-achromatic-bg transition cursor-pointer"
                  title="Delete review"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
