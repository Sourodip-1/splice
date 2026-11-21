import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { Terminal, Zap, Layers, Sparkles, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Splice by Postpipe — The Registry & Engine for Thin MCPs',
  description: 'Your whole API in under 1,500 tokens. 99% less context window bloat for Cursor, Claude Desktop, and Windsurf.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-hSupp screen flex flex-col bg-[#090a0f] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090a0f]/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
            <Link href="/" className="flex items-center gap-2.5 transition hover:opacity-90">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-md shadow-indigo-500/20">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-tight text-white flex items-center gap-1.5">
                  Splice <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono font-medium">MCP</span>
                </span>
                <span className="text-[10px] text-slate-400 -mt-1 font-medium">by Postpipe</span>
              </div>
            </Link>

            <nav className="flex items-center gap-7 text-sm font-medium text-slate-300">
              <Link href="/store" className="flex items-center gap-1.5 transition hover:text-white">
                <Layers className="h-4 w-4 text-indigo-400" />
                Store
              </Link>
              <Link href="/#calculator" className="flex items-center gap-1.5 transition hover:text-white">
                <Sparkles className="h-4 w-4 text-amber-400" />
                Token Diet
              </Link>
              <Link href="/playground" className="flex items-center gap-1.5 transition hover:text-white">
                <Terminal className="h-4 w-4 text-emerald-400" />
                Playground
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/postpipe/splice"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <span>CLI:</span>
                <code className="text-indigo-400 font-mono">npx @postpipe/splice</code>
              </a>
              <Link
                href="/store"
                className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/30 transition hover:bg-indigo-500"
              >
                Browse Registry
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 bg-[#07080d] py-10 text-slate-400 text-xs">
          <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-200">Splice by Postpipe</span>
              <span>— The Registry & Engine for Sub-1.5k Token MCPs.</span>
            </div>
            <div className="flex items-center gap-6">
              <span>Cloudflare Code Mode Architecture</span>
              <span>Zero-VPC Leak Local CLI</span>
              <span>Open Source Apache-2.0</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

