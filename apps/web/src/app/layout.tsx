import type { Metadata } from 'next';
import './globals.css';
import 'lenis/dist/lenis.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';
import { AuthProvider } from '@/context/AuthContext';
import { CookieConsent } from '@/components/CookieConsent';
import { MotionProvider, PageTransition } from '@/components/MotionProvider';
import { CommandPalette } from '@/components/CommandPalette';
import { EnvSetupGuideModal } from '@/components/EnvSetupGuideModal';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://splice.postpipe.in';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'Splice by Postpipe — Ultra-Lean Model Context Protocol (MCP) Registry',
  description: 'Your whole API in under 1,500 tokens. 99% less context window bloat for Cursor, Claude Desktop, and Windsurf.',
  icons: {
    icon: [
      { url: '/splice-tab.png', type: 'image/png', sizes: '271x276' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/splice-tab.png',
    apple: '/splice-tab.png',
  },
  openGraph: {
    title: 'Splice by Postpipe — Ultra-Lean MCP Registry',
    description: 'Your whole API in under 1,500 tokens. 99% less context window bloat for Cursor, Claude Desktop, and Windsurf.',
    url: APP_URL,
    siteName: 'Splice by Postpipe',
    images: [{ url: '/splice-tab.png', width: 271, height: 276, alt: 'Splice by Postpipe Logo' }],
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Splice by Postpipe — Ultra-Lean MCP Registry',
    description: 'Your whole API in under 1,500 tokens for Cursor, Claude Desktop, and Windsurf.',
    images: ['/splice-tab.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-font="sharp" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/splice-tab.png" />
        <link rel="shortcut icon" href="/splice-tab.png" />
        <link rel="apple-touch-icon" href="/splice-tab.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Splice by Postpipe',
              url: APP_URL,
              logo: `${APP_URL.replace(/\/$/, '')}/splice-tab.png`,
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('splice-theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  document.documentElement.setAttribute('data-font', 'sharp');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-achromatic-bg text-achromatic-ink antialiased selection:bg-saffron selection:text-white">
        <AuthProvider>
          <MotionProvider>
            <SmoothScroll />
            <CommandPalette />
            <Navbar />
            <main className="flex-1 flex flex-col">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <CookieConsent />
            <EnvSetupGuideModal />
          </MotionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
