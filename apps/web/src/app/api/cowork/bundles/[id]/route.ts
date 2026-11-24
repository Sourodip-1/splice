import { NextRequest, NextResponse } from 'next/server';
import { getCoworkBundleById } from '@postpipe/splice-store';

const CURATED_BUNDLES: Record<string, any> = {
  bundle_docker_slack: {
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
  bundle_stripe_github_slack: {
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
  bundle_secops_vault: {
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
};

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: 'Bundle ID is required' }, { status: 400 });
    }

    let bundle = await getCoworkBundleById(id);

    // Fallback to curated dictionary
    if (!bundle) {
      bundle = CURATED_BUNDLES[id] || Object.values(CURATED_BUNDLES).find((b: any) => b.slug === id) || null;
    }

    if (!bundle) {
      return NextResponse.json({ error: `Bundle '${id}' not found` }, { status: 404 });
    }

    return NextResponse.json({ bundle });
  } catch (err: any) {
    console.error('[Cowork Bundle ID API] Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
