'use client';

import React, { useState } from 'react';
import { Flag, X, AlertTriangle, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ThemedSelect } from '@/components/ui/themed-select';

interface ReportAbuseModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemType: 'mcp' | 'bundle';
  itemId: string;
  itemTitle: string;
}

const REPORT_REASONS = [
  { id: 'malicious_code', label: 'Malicious Code or Security Backdoor' },
  { id: 'spam', label: 'Spam, Duplicate, or Deceptive Content' },
  { id: 'violates_terms', label: 'Violates Terms of Service or Copyright' },
  { id: 'broken', label: 'Broken or Non-functional MCP Server' },
  { id: 'other', label: 'Other Issue' },
];

export function ReportAbuseModal({
  isOpen,
  onClose,
  itemType,
  itemId,
  itemTitle,
}: ReportAbuseModalProps) {
  const { isAuthenticated } = useAuth();
  const [reason, setReason] = useState<string>('malicious_code');
  const [description, setDescription] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/marketplace/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType,
          itemId,
          reason,
          description: description.trim(),
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 2500);
      } else {
        const data = await res.json();
        setErrorMsg(data.error || 'Failed to submit report');
      }
    } catch {
      setErrorMsg('Network error while reporting');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-2xl border border-achromatic-border bg-achromatic-surface p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-achromatic-border">
          <div className="flex items-center gap-2 text-red-500 font-mono text-sm font-bold">
            <Flag className="w-4 h-4" />
            <span>Report Content</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="font-mono text-sm font-bold text-achromatic-ink">Report Received</h4>
            <p className="font-sans text-xs text-achromatic-muted">
              Thank you for keeping the Splice ecosystem safe. Our moderators will review this listing shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="font-sans text-xs text-achromatic-muted leading-relaxed">
              Reporting <strong className="text-achromatic-ink font-mono">{itemTitle}</strong> ({itemType.toUpperCase()}). Please tell us why this item should be investigated.
            </p>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Reason for Report
              </label>
              <ThemedSelect
                value={reason}
                onChange={setReason}
                options={REPORT_REASONS.map((r) => ({ value: r.id, label: r.label }))}
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                Additional Details (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Include relevant details, logs, or reproducing steps..."
                rows={3}
                className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink placeholder:text-achromatic-muted focus:outline-none focus:border-red-500/50 resize-none"
              />
            </div>

            {errorMsg && (
              <div className="text-xs font-mono text-red-500">{errorMsg}</div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-achromatic-border">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-mono font-medium hover:bg-red-700 transition cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

