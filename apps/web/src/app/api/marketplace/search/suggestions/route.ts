import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@postpipe/splice-store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    if (!q || q.length < 2) {
      return NextResponse.json({ suggestions: [], mcps: [], bundles: [] });
    }

    const sql = getDb();
    if (!sql) {
      return NextResponse.json({ suggestions: [], mcps: [], bundles: [] });
    }

    const queryPattern = `%${q}%`;

    const [mcpRows, bundleRows] = await Promise.all([
      sql`
        SELECT id, name, slug, category, tags, short_description as "shortDescription"
        FROM marketplace_mcps
        WHERE is_public = true AND is_draft = false
          AND (
            LOWER(name) LIKE ${queryPattern}
            OR LOWER(slug) LIKE ${queryPattern}
            OR tags::text ILIKE ${queryPattern}
          )
        LIMIT 6;
      `,
      sql`
        SELECT id, title as name, title, slug, category, tags, short_description as "shortDescription"
        FROM marketplace_bundles
        WHERE is_public = true AND is_draft = false
          AND (
            LOWER(title) LIKE ${queryPattern}
            OR LOWER(slug) LIKE ${queryPattern}
            OR tags::text ILIKE ${queryPattern}
          )
        LIMIT 6;
      `,
    ]);

    const suggestionsSet = new Set<string>();

    for (const row of [...mcpRows, ...bundleRows]) {
      if (row.name && row.name.toLowerCase().includes(q)) {
        suggestionsSet.add(row.name);
      }
      if (row.category && row.category.toLowerCase().includes(q)) {
        suggestionsSet.add(row.category);
      }
      const tags = Array.isArray(row.tags) ? row.tags : [];
      for (const tag of tags) {
        if (typeof tag === 'string' && tag.toLowerCase().includes(q)) {
          suggestionsSet.add(tag);
        }
      }
    }

    return NextResponse.json({
      suggestions: Array.from(suggestionsSet).slice(0, 8),
      mcps: mcpRows,
      bundles: bundleRows,
    });
  } catch (err: any) {
    console.error('Error fetching search suggestions:', err);
    return NextResponse.json({ suggestions: [], mcps: [], bundles: [] });
  }
}
