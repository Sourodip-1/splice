import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth';
import {
  getUserCoworkBundles,
  upsertCoworkBundle,
  deleteCoworkBundle,
  DbCoworkBundle,
} from '@postpipe/splice-store';

const CURATED_BUNDLES: Array<Omit<DbCoworkBundle, 'userId' | 'createdAt' | 'updatedAt'>> = [
  {
    id: 'bundle_docker_slack',
    slug: 'docker-slack-ops',
    title: 'Docker & Slack Incident Responder',
    userPrompt: 'Monitor Docker containers on our production host and post incident alerts to Slack in #infra',
    mcps: ['docker', 'slack'],
    description: 'Inspects container health, restarts crashed containers, and posts triage reports to Slack in 1 turn.',
    systemInstructions: 'You have access to Docker and Slack Code Mode tools. Use search to find container and messaging methods, and execute to query both in 1 turn.',
    sampleCapabilities: [
      'Inspect container status and filter exited containers',
      'Restart exited container and post log snippet to Slack #infra',
    ],
    requiredEnv: ['DOCKER_HOST', 'SLACK_BOT_TOKEN'],
    isPublic: true,
  },
  {
    id: 'bundle_stripe_github_slack',
    slug: 'stripe-github-slack',
    title: 'Billing & Repo Incident Auto-Triage',
    userPrompt: 'Track Stripe failed charges, cross-reference customer GitHub issues, and alert on Slack',
    mcps: ['stripe', 'github', 'slack'],
    description: 'Cross-references failed Stripe charges with GitHub issues and pushes Slack notifications in 1 turn.',
    systemInstructions: 'You have access to Stripe, GitHub, and Slack tools. Run cross-API triage in QuickJS without leaking sensitive charge data.',
    sampleCapabilities: [
      'Audit recent failed charges and locate customer GitHub issues',
      'Post consolidated incident alert to Slack #billing-ops',
    ],
    requiredEnv: ['STRIPE_SECRET_KEY', 'GITHUB_TOKEN', 'SLACK_WEBHOOK_URL'],
    isPublic: true,
  },
  {
    id: 'bundle_secops_vault',
    slug: '1password-gitlab-ably',
    title: 'Vault Key & CI/CD Broadcaster',
    userPrompt: 'Audit 1Password vault credentials, update GitLab CI/CD protected variables, and broadcast rotation signal',
    mcps: ['1password', 'gitlab', 'ably'],
    description: 'Audits secrets in 1Password, updates GitLab CI deploy tokens, and broadcasts rotation over Ably.',
    systemInstructions: 'You have access to 1Password, GitLab, and Ably tools. Keep all secrets strictly inside local QuickJS memory.',
    sampleCapabilities: [
      'Audit 1Password items for expiring API keys',
      'Update GitLab CI/CD protected variable and broadcast over Ably',
    ],
    requiredEnv: ['OP_CONNECT_TOKEN', 'GITLAB_TOKEN', 'ABLY_API_KEY'],
    isPublic: true,
  },
];

export async function GET(req: NextRequest) {
  try {
    const user = await getServerSession();
    if (!user) {
      const guestBundles = CURATED_BUNDLES.map((b) => ({
        ...b,
        userId: 'guest',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }));
      return NextResponse.json({ bundles: guestBundles, isGuest: true });
    }

    let bundles = await getUserCoworkBundles(user.id);

    // Auto-seed curated bundles for new user if empty
    if (bundles.length === 0) {
      for (const cur of CURATED_BUNDLES) {
        const saved = await upsertCoworkBundle({
          userId: user.id,
          slug: cur.slug,
          title: cur.title,
          userPrompt: cur.userPrompt,
          mcps: cur.mcps,
          description: cur.description,
          systemInstructions: cur.systemInstructions,
          sampleCapabilities: cur.sampleCapabilities,
          requiredEnv: cur.requiredEnv,
          isPublic: cur.isPublic,
        });
        if (saved) bundles.push(saved);
      }
    }

    return NextResponse.json({ bundles, isGuest: false });
  } catch (err: any) {
    console.error('[Cowork Bundles API] GET error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getServerSession();
    if (!user) {
      return NextResponse.json({ error: 'Authentication required to save bundles' }, { status: 401 });
    }

    const body = await req.json();
    const {
      id,
      slug,
      title,
      userPrompt,
      mcps = [],
      description,
      systemInstructions,
      sampleCapabilities = [],
      requiredEnv = [],
      isPublic = true,
    } = body;

    if (!title || !userPrompt || !mcps || mcps.length === 0) {
      return NextResponse.json(
        { error: 'Title, userPrompt, and at least one MCP are required' },
        { status: 400 }
      );
    }

    const cleanSlug = (slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .replace(/-+/g, '-');

    const saved = await upsertCoworkBundle({
      id: id && !id.startsWith('bundle_') ? id : undefined,
      userId: user.id,
      slug: cleanSlug,
      title,
      userPrompt,
      mcps,
      description,
      systemInstructions,
      sampleCapabilities,
      requiredEnv,
      isPublic,
    });

    if (!saved) {
      return NextResponse.json({ error: 'Failed to persist bundle in Neon DB' }, { status: 500 });
    }

    return NextResponse.json({ bundle: saved });
  } catch (err: any) {
    console.error('[Cowork Bundles API] POST error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getServerSession();
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Bundle ID is required' }, { status: 400 });
    }

    const ok = await deleteCoworkBundle(id, user.id);
    return NextResponse.json({ ok });
  } catch (err: any) {
    console.error('[Cowork Bundles API] DELETE error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

