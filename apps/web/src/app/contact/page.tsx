'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, MessageSquare, Send, Check, ArrowLeft, Terminal } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-achromatic-muted hover:text-achromatic-ink transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>

        <div className="space-y-4 pb-8 border-b border-achromatic-border">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-saffron/30 bg-saffron/10 text-saffron text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>Developer Support</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-achromatic-ink">
            Contact Splice
          </h1>
          <p className="font-sans text-xs sm:text-sm text-achromatic-muted max-w-xl leading-relaxed">
            Have questions about publishing MCP specifications, enterprise organization workspaces, or token diet optimization? Get in touch with our engineering team.
          </p>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4 text-xs font-mono">
            <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
              <span className="text-achromatic-muted block text-[10px] uppercase tracking-wider">GitHub Issues</span>
              <a
                href="https://github.com/postpipe/splice/issues"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-achromatic-ink hover:text-saffron transition flex items-center gap-1"
              >
                <span>github.com/postpipe/splice</span>
              </a>
              <p className="font-sans text-[11px] text-achromatic-muted">
                Bug reports, feature requests, and open-source runtime discussions.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-2">
              <span className="text-achromatic-muted block text-[10px] uppercase tracking-wider">Direct Email</span>
              <span className="font-bold text-achromatic-ink">support@postpipe.com</span>
              <p className="font-sans text-[11px] text-achromatic-muted">
                Enterprise support, publisher verification, and moderation inquiries.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-achromatic-border bg-achromatic-surface space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-achromatic-ink mb-2">
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none focus:border-saffron/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-mono text-achromatic-ink focus:outline-none"
                >
                  <option value="General Support">General Support</option>
                  <option value="MCP Publisher Verification">MCP Publisher Verification</option>
                  <option value="Enterprise Workspaces">Enterprise Workspaces</option>
                  <option value="Security Report">Security or Abuse Report</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-achromatic-muted mb-1.5">
                  Message *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full p-3 rounded-xl border border-achromatic-border bg-achromatic-bg text-xs font-sans text-achromatic-ink focus:outline-none focus:border-saffron/60 resize-none"
                />
              </div>

              {submitted && (
                <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Thank you! Your message has been received.</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

