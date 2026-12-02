import type { MetadataRoute } from 'next';
import { listMarketplaceSitemapEntries } from '@splice-mcp/store';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://splice.postpipe.in').replace(/\/$/, '');
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/store`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/cowork`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/playground`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const { bundles, mcps } = await listMarketplaceSitemapEntries();

    for (const b of bundles) {
      dynamicRoutes.push({
        url: `${baseUrl}/cowork/bundle/${encodeURIComponent(b.id)}`,
        lastModified: new Date(b.updatedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }

    for (const m of mcps) {
      dynamicRoutes.push({
        url: `${baseUrl}/cowork/mcp/${encodeURIComponent(m.slug)}`,
        lastModified: new Date(m.updatedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  } catch {
    // Fallback to static routes if DB is unavailable during build
  }

  return [...staticRoutes, ...dynamicRoutes];
}
