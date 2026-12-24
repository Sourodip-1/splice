import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { listMarketplaceMcps, upsertMarketplaceMcp, logUserActivity } from '@splice-mcp/store';
import { getServerSession } from '@/lib/auth';
import { validateMcpSubmission } from '@/lib/mcp-submission';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const tag = searchParams.get('tag') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = (searchParams.get('sort') as any) || 'popularity';
    const limit = parseInt(searchParams.get('limit') || '48', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    const mcps = await listMarketplaceMcps({
      category,
      tag,
      search,
      sort,
      limit,
      offset,
      isPublicOnly: true,
    });

    return NextResponse.json({ mcps, total: mcps.length });
  } catch (err: any) {
    console.error('Error listing marketplace mcps:', err);
    return NextResponse.json({ error: 'Failed to fetch MCPs' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await req.json();
    const { isPublic = true, isDraft = false } = body ?? {};

    const validation = validateMcpSubmission(body);
    if (!validation.ok || !validation.value) {
      return NextResponse.json(
        {
          error: 'The MCP submission did not pass validation.',
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    const submission = validation.value;

    const mcp = await upsertMarketplaceMcp({
      userId: session.id,
      name: submission.name,
      slug: submission.slug,
      shortDescription: submission.shortDescription,
      description: submission.description,
      logoUrl: submission.logoUrl || '',
      websiteUrl: submission.websiteUrl || '',
      githubUrl: submission.githubUrl || '',
      docsUrl: submission.docsUrl || '',
      category: submission.category,
      tags: submission.tags,
      searchKeywords: submission.tags,
      transports: submission.transports,
      manifest: submission.manifest,
      version: submission.version,
      isPublic: isPublic !== false,
      isDraft: Boolean(isDraft),
    });

    if (!mcp) {
      return NextResponse.json(
        { error: 'Failed to store the MCP server. Please retry.' },
        { status: 500 }
      );
    }

    await logUserActivity(
      session.id,
      isDraft ? 'saved_draft_mcp' : 'published_mcp',
      'mcp',
      mcp.id,
      mcp.name,
      { slug: mcp.slug, version: mcp.version }
    );

    revalidatePath('/store');
    revalidatePath('/cowork');

    const cliInjection = {
      addCommand: `npx @splice-mcp/splice add ${mcp.slug}`,
      runCommand: `npx @splice-mcp/splice run ${mcp.slug}`,
      mcpJson: {
        mcpServers: {
          [mcp.slug]: {
            command: 'npx',
            args: ['-y', '@splice-mcp/splice', 'run', mcp.slug],
          },
        },
      },
    };

    return NextResponse.json({ mcp, cliInjection, warnings: validation.warnings }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating marketplace mcp:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}
