'use client';

import React, { useState } from 'react';
import { MessageSquare, Trash2, Send } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { DbReview } from '@postpipe/splice-store';

interface ItemReviewsSectionProps {
  itemType: 'mcp' | 'bundle';
  itemId: string;
  initialReviews?: DbReview[];
  averageRating?: number;
  totalRatings?: number;
}

export function ItemReviewsSection({
  itemType,
  itemId,
  initialReviews = [],
  averageRating = 5.0,
  totalRatings = 0,
}: ItemReviewsSectionProps) {
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState<DbReview[]>(initialReviews);

  React.useEffect(() => {
    setReviews(initialReviews);
  }, [initialReviews]);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }

    if (rating < 1 || rating > 5) {
      setErrorMsg('Please select a rating between 1 and 5.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await fetch('/api/marketplace/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType,
          itemId,
          rating,
          comment: comment.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        // Update review list
        const updatedList = [
          {
            id: data.review?.id || `rev_${Date.now()}`,
            userId: user?.id || '',
            itemId,
            rating,
            comment: comment.trim(),
            userName: user?.name || 'You',
            userAvatar: user?.avatarUrl,
            username: user?.name?.toLowerCase().replace(/\s+/g, '-'),
            isVerified: false,
            createdAt: new Date().toISOString(),
          } as unknown as DbReview,
          ...reviews.filter((r) => r.userId !== user?.id),
        ];
        setReviews(updatedList);
        setComment('');
        setSuccessMsg('Thank you! Your review has been recorded.');
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to submit review');
      }
    } catch {
      setErrorMsg('Network error while submitting review');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm('Are you sure you want to remove your review?')) return;

    try {
      const res = await fetch(`/api/marketplace/review?reviewId=${reviewId}&itemType=${itemType}&itemId=${itemId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReviews(reviews.filter((r) => r.id !== reviewId));
      }
    } catch (err) {
      console.error('Failed to delete review:', err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
        <div className="flex items-center gap-4">
          <div className="text-center sm:text-left">
            <div className="text-3xl font-mono font-bold text-achromatic-ink">
              {(averageRating || 5.0).toFixed(1)}
            </div>
            <div className="text-[11px] font-mono text-achromatic-muted mt-0.5">
              Rating out of 5.0
            </div>
          </div>

          <div className="h-10 w-[1px] bg-achromatic-border" />

          <div>
            <p className="text-xs font-mono text-achromatic-muted">
              Based on <strong className="text-achromatic-ink">{totalRatings || reviews.length}</strong> verified community reviews
            </p>
          </div>
        </div>
      </div>

      {/* Review Submission Form */}
      <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-3 flex items-center gap-2">
          <MessageSquare className="w-3.5 h-3.5 text-saffron" />
          <span>Write a Review</span>
        </h4>

        {isAuthenticated ? (
          <form onSubmit={handleSubmitReview} className="space-y-4">
            {/* Score Selector */}
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Score (1 to 5)
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((s) => {
                  const active = s === rating;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition cursor-pointer border ${
                        active
                          ? 'bg-saffron text-white border-saffron shadow-xs'
                          : 'bg-achromatic-bg text-achromatic-muted border-achromatic-border hover:border-achromatic-ink hover:text-achromatic-ink'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
                <span className="text-xs font-mono text-achromatic-muted ml-2">
                  {rating === 5 ? 'Excellent' : rating === 4 ? 'Good' : rating === 3 ? 'Average' : 'Needs work'}
                </span>
              </div>
            </div>

            {/* Comment Area */}
            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Written Feedback (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience using this in Cursor, Claude, Antigravity, or VS Code..."
                rows={3}
                className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-saffron/60 transition resize-none"
              />
            </div>

            {errorMsg && (
              <div className="text-xs font-mono text-red-500">{errorMsg}</div>
            )}
            {successMsg && (
              <div className="text-xs font-mono text-emerald-500">{successMsg}</div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Submitting...' : 'Post Review'}</span>
            </button>
          </form>
        ) : (
          <div className="text-xs font-mono text-achromatic-muted py-2">
            Please{' '}
            <a href={`/login?redirect=${encodeURIComponent(window.location.pathname)}`} className="text-saffron underline">
              sign in
            </a>{' '}
            to rate and review this {itemType === 'mcp' ? 'MCP server' : 'bundle'}.
          </div>
        )}
      </div>

      {/* Existing Reviews List */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink">
          Community Reviews ({reviews.length})
        </h4>

        {reviews.length === 0 ? (
          <div className="p-6 text-center rounded-xl border border-dashed border-achromatic-border text-xs font-mono text-achromatic-muted">
            No written reviews yet. Be the first to share your feedback!
          </div>
        ) : (
          reviews.map((rev) => {
            const isOwner = user?.id === rev.userId;
            const author = (rev as any).username || (rev as any).userName || 'User';

            return (
              <div
                key={rev.id}
                className="p-4 rounded-xl border border-achromatic-border bg-achromatic-surface flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-achromatic-ink">
                      @{author}
                    </span>
                    <span className="px-2 py-0.5 rounded border border-achromatic-border bg-achromatic-bg text-[10px] font-mono font-bold text-saffron">
                      Score: {rev.rating} / 5
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-achromatic-muted">
                    <span>
                      {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : 'Recent'}
                    </span>
                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev.id)}
                        className="text-achromatic-muted hover:text-red-500 transition cursor-pointer p-1"
                        title="Delete review"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {(rev.review || (rev as any).comment) && (
                  <p className="font-sans text-xs text-achromatic-ink leading-relaxed mt-1">
                    {rev.review || (rev as any).comment}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
