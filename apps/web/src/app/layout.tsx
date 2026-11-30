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
import { SPLICE_APP_URL, SPLICE_CORE_KEYWORDS } from '@/lib/seo';

const APP_URL = SPLICE_APP_URL;

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  applicationName: 'Splice by Postpipe',
  title: {
    default: 'Splice by Postpipe — Ultra-Lean MCP Store, MCP Market & Code Mode Registry',
    template: '%s | Splice by Postpipe',
  },
  description:
    'Splice by Postpipe is the ultra-lean MCP Store and MCP Market. Compile 1,600+ Model Context Protocol servers and REST APIs into sub-1,500 token Code Mode tools for Cursor, Claude Desktop, Windsurf, and Google Antigravity.',
  keywords: SPLICE_CORE_KEYWORDS,
  authors: [{ name: 'Postpipe', url: 'https://postpipe.in' }],
  creator: 'Postpipe',
  publisher: 'Postpipe',
  category: 'Developer Tools',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/splice-tab.png', type: 'image/png', sizes: '271x276' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/splice-tab.png',
    apple: '/splice-tab.png',
  },
  openGraph: {
    title: 'Splice by Postpipe — MCP Store, MCP Market & Code Mode Registry',
    description:
      'Your whole API in under 1,500 tokens. Browse 1,600+ MCP servers and CoWork bundles for Cursor, Claude Desktop, Windsurf, and Antigravity.',
    url: APP_URL,
    siteName: 'Splice by Postpipe',
    locale: 'en_US',
    images: [{ url: '/splice-tab.png', width: 271, height: 276, alt: 'Splice by Postpipe Logo' }],
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Splice by Postpipe — MCP Store & Code Mode Registry',
    description:
      'Your whole API in under 1,500 tokens. Browse 1,600+ MCP servers & CoWork bundles for Cursor, Claude Desktop, and Windsurf.',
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
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${APP_URL}/#organization`,
                  name: 'Splice by Postpipe',
                  alternateName: ['Splice', 'Postpipe', 'Postpipe Splice', 'MCPstore', 'MCPmarket'],
                  url: APP_URL,
                  logo: `${APP_URL}/splice-tab.png`,
                  sameAs: [
                    'https://postpipe.in',
                    'https://github.com/postpipe',
                    'https://www.npmjs.com/package/@splice-mcp/splice',
                  ],
                },
                {
                  '@type': 'WebSite',
                  '@id': `${APP_URL}/#website`,
                  url: APP_URL,
                  name: 'Splice by Postpipe',
                  alternateName: ['Splice MCP Store', 'Postpipe Splice', 'MCP Store', 'MCP Market'],
                  publisher: { '@id': `${APP_URL}/#organization` },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: {
                      '@type': 'EntryPoint',
                      urlTemplate: `${APP_URL}/store?q={search_term_string}`,
                    },
                    'query-input': 'required name=search_term_string',
                  },
                },
                {
                  '@type': 'SoftwareApplication',
                  name: 'Splice by Postpipe',
                  alternateName: ['Splice CLI', 'Code Mode MCP', '@splice-mcp/splice'],
                  applicationCategory: 'DeveloperApplication',
                  operatingSystem: 'macOS, Linux, Windows',
                  url: APP_URL,
                  description:
                    'Ultra-lean Code Mode MCP compiler, CLI, and MCP Store that compresses thousands of API endpoints into 3 sandboxed tools under 1,500 tokens.',
                  offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD',
                  },
                  creator: { '@id': `${APP_URL}/#organization` },
                },
              ],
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
