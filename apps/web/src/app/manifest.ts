import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Splice by Postpipe — MCP Store & Code Mode Registry',
    short_name: 'Splice',
    description:
      'Ultra-lean Model Context Protocol (MCP) store, CoWork bundle marketplace, and OpenAPI Code Mode compiler by Postpipe.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F7F4',
    theme_color: '#EA580C',
    categories: ['developer tools', 'productivity', 'utilities'],
    icons: [
      {
        src: '/splice-tab.png',
        sizes: '271x276',
        type: 'image/png',
      },
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}

