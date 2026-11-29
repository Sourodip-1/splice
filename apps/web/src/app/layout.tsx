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

export const metadata: Metadata = {
  title: 'Splice by Postpipe — Ultra-Lean Model Context Protocol (MCP) Registry',
  description: 'Your whole API in under 1,500 tokens. 99% less context window bloat for Cursor, Claude Desktop, and Windsurf.',
  icons: {
    icon: [
      { url: '/splice-tab.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/splice-tab.png',
    apple: '/splice-tab.png',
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
          </MotionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
