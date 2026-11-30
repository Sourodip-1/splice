import type { MetadataRoute } from 'next';
import { listMarketplaceBundles, listMarketplaceMcps } from '@splice-mcp/store';

export const dynamic = 'force-dynamic';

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
    const [bundles, mcpsResult] = await Promise.all([
      listMarketplaceBundles({ limit: 1000 }),
      listMarketplaceMcps({ limit: 2500 }),
    ]);

    for (const b of bundles || []) {
      if (b.isPublic && !b.isDraft) {
        dynamicRoutes.push({
          url: `${baseUrl}/cowork/bundle/${b.id}`,
          lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
          changeFrequency: 'weekly',
          priority: 0.7,
        });
      }
    }

    const mcps = Array.isArray(mcpsResult) ? mcpsResult : (mcpsResult as any)?.mcps || [];
    for (const m of mcps) {
      if (m.isPublic !== false && !m.isDraft && m.slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/cowork/mcp/${m.slug}`,
          lastModified: m.updatedAt ? new Date(m.updatedAt) : now,
          changeFrequency: 'weekly',
          priority: 0.7,
        });
      }
    }
  } catch {
    // Fallback to static routes if DB is unavailable during build
  }

  return [...staticRoutes, ...dynamicRoutes];
}

