'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Terminal, Copy, Check, Sparkles, Layers, ShieldCheck, ChevronRight } from 'lucide-react';
import { getMcpIcon } from '@/components/svg/McpBrandIcons';
import { rubberySpring, bouncySpring, smoothSpring } from '@/lib/animate-ui';

export interface SpliceSpecimen {
  name: string;
  title: string;
  category: 'Billing' | 'DevOps' | 'Database' | 'Cloud' | 'Comms' | 'AI' | 'Commerce';
  endpoints: number;
  rawTokens: number;
  thinTokens: number;
  reduction: string;
  description: string;
  sampleCode: string;
  rawSchemaSample: string;
}

export const FEATURED_SPLICES_ROW_1: SpliceSpecimen[] = [
  {
    name: 'stripe',
    title: 'Stripe Payments',
    category: 'Billing',
    endpoints: 612,
    rawTokens: 58400,
    thinTokens: 340,
    reduction: '99.4%',
    description: 'Process customer charges, refunds, subscriptions, and payment methods via in-sandbox QuickJS execution.',
    sampleCode: `// 1-Turn Code Mode Execution inside QuickJS Isolate:
const charges = await client.listCharges({ limit: 10 });
return charges.data
  .filter(c => c.paid && c.amount > 5000)
  .map(c => ({ id: c.id, amount: c.amount / 100, currency: c.currency }));`,
    rawSchemaSample: `{
  "openapi": "3.0.0",
  "paths": {
    "/v1/charges": { "post": { "parameters": [/* 85 nested properties */] } },
    "/v1/customers": { "post": { "parameters": [/* 112 nested properties */] } },
    /* ... 610 more endpoint schemas consuming 58,400 tokens ... */
  }
}`
  },
  {
    name: 'github',
    title: 'GitHub v3 REST',
    category: 'DevOps',
    endpoints: 845,
    rawTokens: 74200,
    thinTokens: 380,
    reduction: '99.5%',
    description: 'Manage pull requests, issues, repo commits, workflows, and org teams without bloating context.',
    sampleCode: `// Query repos & filter stargazers in isolate without spilling rows into context:
const repos = await client.listUserRepos({ username: "octocat" });
return repos
  .filter(r => r.stargazers_count > 50)
  .map(r => ({ name: r.name, stars: r.stargazers_count, url: r.html_url }));`,
    rawSchemaSample: `{
  "paths": {
    "/repos/{owner}/{repo}/pulls": { /* 140 lines of JSON schema */ },
    "/repos/{owner}/{repo}/issues": { /* 210 lines of JSON schema */ }
    /* ... 843 more endpoints ... */
  }
}`
  },
  {
    name: 'cloudflare',
    title: 'Cloudflare Network',
    category: 'Cloud',
    endpoints: 310,
    rawTokens: 36800,
    thinTokens: 320,
    reduction: '99.1%',
    description: 'Purge edge caches, adjust DNS records, deploy Workers, and manage KV namespaces.',
    sampleCode: `// Edge DNS record batch update:
const zones = await client.listZones({ name: "example.com" });
const zoneId = zones.result[0].id;
return await client.createDnsRecord({ zoneId, type: "CNAME", name: "agent", content: "mcp.postpipe.org" });`,
    rawSchemaSample: `{
  "paths": {
    "/zones/{zone_id}/dns_records": { /* 94 properties */ },
    "/zones/{zone_id}/workers/scripts": { /* 130 properties */ }
  }
}`
  },
  {
    name: 'linear',
    title: 'Linear Issues',
    category: 'DevOps',
    endpoints: 140,
    rawTokens: 19500,
    thinTokens: 290,
    reduction: '98.5%',
    description: 'Track sprint cycles, create issues, update project statuses, and link PRs in one turn.',
    sampleCode: `// Search backlog tickets and find high-priority blockers:
const issues = await client.listIssues({ filter: { state: { name: { eq: "In Progress" } } } });
return issues.nodes.map(i => ({ identifier: i.identifier, title: i.title, priority: i.priority }));`,
    rawSchemaSample: `{
  "paths": {
    "/graphql": { /* monolithic schema dump consuming 19,500 tokens */ }
  }
}`
  },
  {
    name: 'supabase',
    title: 'Supabase Data API',
    category: 'Database',
    endpoints: 95,
    rawTokens: 14200,
    thinTokens: 260,
    reduction: '98.2%',
    description: 'Query Postgres tables, trigger Edge Functions, and manage Row Level Security policies.',
    sampleCode: `// Query users with pending onboarding:
const users = await client.from("profiles").select("id, email, role").eq("is_verified", true).limit(5);
return users.data;`,
    rawSchemaSample: `{
  "paths": {
    "/rest/v1/{table}": { /* dynamic schema OpenAPI definitions */ }
  }
}`
  },
  {
    name: 'posthog',
    title: 'PostHog Analytics',
    category: 'DevOps',
    endpoints: 185,
    rawTokens: 24100,
    thinTokens: 310,
    reduction: '98.7%',
    description: 'Capture user funnel events, query feature flags, and compute cohort retention rates.',
    sampleCode: `// Discover active experimentation flags for user cohort:
const flags = await client.listFeatureFlags();
return flags.results.filter(f => f.active).map(f => ({ key: f.key, rollOut: f.rollout_percentage }));`,
    rawSchemaSample: `{
  "paths": {
    "/api/projects/{project_id}/feature_flags": { /* 80 properties */ }
  }
}`
  },
  {
    name: 'neon',
    title: 'Neon Serverless',
    category: 'Database',
    endpoints: 68,
    rawTokens: 11200,
    thinTokens: 240,
    reduction: '97.9%',
    description: 'Instant Postgres branching, compute scaling, and schema migrations via REST endpoints.',
    sampleCode: `// Branch parent database for PR testing:
const branch = await client.createProjectBranch({ projectId: "neon-prod", branchName: "pr-42-test" });
return { branchId: branch.id, connectionUri: branch.connection_uri };`,
    rawSchemaSample: `{
  "paths": {
    "/projects/{project_id}/branches": { /* 65 properties */ }
  }
}`
  },
  {
    name: 'twilio',
    title: 'Twilio Voice & SMS',
    category: 'Comms',
    endpoints: 320,
    rawTokens: 41200,
    thinTokens: 330,
    reduction: '99.2%',
    description: 'Send transactional SMS, verify 2FA phone tokens, and trigger programmable voice dispatch.',
    sampleCode: `// Dispatch verification SMS:
return await client.createMessage({
  to: "+15550199",
  from: "+15550100",
  body: "Your agent verification token is 492-108."
});`,
    rawSchemaSample: `{
  "paths": {
    "/2010-04-01/Accounts/{AccountSid}/Messages.json": { /* 92 properties */ }
  }
}`
  }
];

export const FEATURED_SPLICES_ROW_2: SpliceSpecimen[] = [
  {
    name: 'slack',
    title: 'Slack Web API',
    category: 'Comms',
    endpoints: 174,
    rawTokens: 26500,
    thinTokens: 310,
    reduction: '98.8%',
    description: 'Post structured block kit messages, manage channels, and dispatch notification webhooks.',
    sampleCode: `// Post release announcement block to ops channel:
return await client.postChatMessage({
  channel: "#deployments",
  text: "Splice v1.4 compiled with zero schema overhead.",
  blocks: [{ type: "section", text: { type: "mrkdwn", text: "*Splice v1.4 Deployed*\\n380 tokens runtime." } }]
});`,
    rawSchemaSample: `{
  "paths": {
    "/chat.postMessage": { /* 70 nested block kit schema properties */ }
  }
}`
  },
  {
    name: 'resend',
    title: 'Resend Transactional',
    category: 'Comms',
    endpoints: 24,
    rawTokens: 4600,
    thinTokens: 190,
    reduction: '95.9%',
    description: 'Deliver transactional emails with DKIM verification and real-time open/click telemetry.',
    sampleCode: `// Send welcome email:
return await client.sendEmail({
  from: "Splice <bot@postpipe.org>",
  to: ["founder@company.com"],
  subject: "Your Thin MCP is compiled",
  html: "<p>Your QuickJS server uses only 340 tokens.</p>"
});`,
    rawSchemaSample: `{
  "paths": {
    "/emails": { "post": { /* JSON schema */ } }
  }
}`
  },
  {
    name: 'notion',
    title: 'Notion Workspaces',
    category: 'DevOps',
    endpoints: 82,
    rawTokens: 17800,
    thinTokens: 280,
    reduction: '98.4%',
    description: 'Query database pages, append markdown blocks, and update relations seamlessly.',
    sampleCode: `// Query tasks database for pending sprints:
const pages = await client.queryDatabase({
  database_id: "tasks-db",
  filter: { property: "Status", select: { equals: "Ready for Dev" } }
});
return pages.results.map(p => ({ id: p.id, title: p.properties.Name.title[0]?.plain_text }));`,
    rawSchemaSample: `{
  "paths": {
    "/v1/databases/{database_id}/query": { /* 88 properties */ }
  }
}`
  },
  {
    name: 'shopify',
    title: 'Shopify Admin',
    category: 'Commerce',
    endpoints: 290,
    rawTokens: 44300,
    thinTokens: 350,
    reduction: '99.2%',
    description: 'Manage store inventory, update product listings, and process orders and fulfillment.',
    sampleCode: `// Query low-inventory SKUs:
const products = await client.listProducts({ limit: 20 });
return products.products
  .flatMap(p => p.variants)
  .filter(v => v.inventory_quantity < 5)
  .map(v => ({ title: v.title, sku: v.sku, stock: v.inventory_quantity }));`,
    rawSchemaSample: `{
  "paths": {
    "/admin/api/2024-01/products.json": { /* 110 properties */ }
  }
}`
  },
  {
    name: 'anthropic',
    title: 'Anthropic Claude',
    category: 'AI',
    endpoints: 35,
    rawTokens: 7200,
    thinTokens: 220,
    reduction: '96.9%',
    description: 'Invoke Claude 3.5 Sonnet and Haiku via thin agent tool mode without schema duplication.',
    sampleCode: `// Route secondary verification task:
return await client.createMessage({
  model: "claude-3-5-sonnet-latest",
  max_tokens: 300,
  messages: [{ role: "user", content: "Summarize test outcomes." }]
});`,
    rawSchemaSample: `{
  "paths": {
    "/v1/messages": { /* tool use and content block schema */ }
  }
}`
  },
  {
    name: 'openai',
    title: 'OpenAI API',
    category: 'AI',
    endpoints: 110,
    rawTokens: 21400,
    thinTokens: 290,
    reduction: '98.6%',
    description: 'Embeddings generation, completions, vision analysis, and audio transcription.',
    sampleCode: `// Generate vector embeddings in sandbox:
const res = await client.createEmbeddings({
  model: "text-embedding-3-small",
  input: ["Thin MCPs preserve context window."]
});
return res.data[0].embedding.slice(0, 5);`,
    rawSchemaSample: `{
  "paths": {
    "/v1/chat/completions": { /* huge JSON schema */ }
  }
}`
  },
  {
    name: 'sentry',
    title: 'Sentry Tracing',
    category: 'DevOps',
    endpoints: 155,
    rawTokens: 23400,
    thinTokens: 300,
    reduction: '98.7%',
    description: 'Inspect runtime exceptions, monitor unresolved crash traces, and mute alerts.',
    sampleCode: `// Triage recent unhandled production exceptions:
const issues = await client.listProjectIssues({ projectSlug: "web-prod" });
return issues
  .filter(i => i.level === "error" && i.count > 10)
  .map(i => ({ id: i.id, title: i.title, events: i.count }));`,
    rawSchemaSample: `{
  "paths": {
    "/api/0/projects/{organization_slug}/{project_slug}/issues/": { /* 95 properties */ }
  }
}`
  },
  {
    name: 'docker',
    title: 'Docker Engine',
    category: 'Cloud',
    endpoints: 160,
    rawTokens: 25100,
    thinTokens: 310,
    reduction: '98.8%',
    description: 'Inspect containers, pull verified images, manage volumes, and monitor container metrics.',
    sampleCode: `// List running containers:
const containers = await client.listContainers({ all: false });
return containers.map(c => ({ id: c.Id.slice(0, 12), names: c.Names, image: c.Image }));`,
    rawSchemaSample: `{
  "paths": {
    "/containers/json": { /* nested schema */ }
  }
}`
  }
];

export function FeaturedSplicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSplice, setSelectedSplice] = useState<SpliceSpecimen>(FEATURED_SPLICES_ROW_1[0]);
  const [activeViewMode, setActiveViewMode] = useState<'code' | 'schema'>('code');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const categories = ['All', 'Billing', 'DevOps', 'Cloud', 'Database', 'Comms', 'AI'];

  const filterRow = (row: SpliceSpecimen[]) => {
    if (activeCategory === 'All') return row;
    return row.filter(s => s.category === activeCategory);
  };

  const filteredRow1 = filterRow(FEATURED_SPLICES_ROW_1);
  const filteredRow2 = filterRow(FEATURED_SPLICES_ROW_2);

  // If filtered row is empty or short, fallback to showing full row so marquee keeps moving smoothly
  const displayRow1 = filteredRow1.length > 0 ? filteredRow1 : FEATURED_SPLICES_ROW_1;
  const displayRow2 = filteredRow2.length > 0 ? filteredRow2 : FEATURED_SPLICES_ROW_2;

  const handleCopyCommand = (name: string) => {
    navigator.clipboard.writeText(`npx @postpipe/splice serve ${name} --safe-only`);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section className="relative w-full py-16 sm:py-20 overflow-hidden">
      {/* Dynamic Keyframes for Ultra-Smooth Infinite Loop & Pause on Hover */}
      <style>{`
        @keyframes spliceMarqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes spliceMarqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-splice-left {
          display: flex;
          width: max-content;
          animation: spliceMarqueeLeft 42s linear infinite;
        }
        .animate-splice-right {
          display: flex;
          width: max-content;
          animation: spliceMarqueeRight 48s linear infinite;
        }
        .animate-splice-left:hover,
        .animate-splice-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-saffron font-bold">
                Featured Catalog · 1,028+ Servers
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-achromatic-ink tracking-tight">
              Pre-Compiled Thin Splices
            </h2>
            <p className="text-xs sm:text-sm text-achromatic-muted mt-2 font-mono max-w-2xl leading-relaxed">
              Full OpenAPI schemas compiled into 3-tool QuickJS Code Mode runtimes. Hover to pause, click to inspect token diet.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 p-1 border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface overflow-x-auto max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-mono transition-all ${
                    activeCategory === cat
                      ? 'bg-saffron text-white font-bold'
                      : 'text-achromatic-muted hover:text-achromatic-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <motion.div whileHover={{ x: 2, transition: rubberySpring }}>
              <Link
                href="/store"
                className="inline-flex items-center gap-1 text-xs font-mono font-bold text-saffron hover:underline px-2 py-1 shrink-0"
              >
                <span>All 1,028+</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Infinite Dual-Row Marquee Showcase */}
      <div className="relative w-full space-y-4">
        {/* Horizontal Gradient Vignette / Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 z-20 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 z-20 bg-gradient-to-l from-background to-transparent" />

        {/* Row 1: Leftward Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-left gap-4">
            {[...displayRow1, ...displayRow1].map((splice, idx) => {
              const isSelected = selectedSplice.name === splice.name;
              return (
                <div
                  key={`r1-${splice.name}-${idx}`}
                  onClick={() => setSelectedSplice(splice)}
                  className={`w-[290px] sm:w-[330px] p-4 transition-all duration-200 cursor-pointer border select-none ${
                    isSelected
                      ? 'border-saffron bg-saffron/[0.03] dark:bg-saffron/[0.06] ring-1 ring-saffron/50'
                      : 'border-black/[0.07] dark:border-white/[0.07] bg-achromatic-surface hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated shrink-0">
                        {getMcpIcon(splice.name, "w-5 h-5")}
                      </div>
                      <div className="truncate">
                        <h4 className="font-sans font-bold text-sm text-achromatic-ink truncate">
                          {splice.title}
                        </h4>
                        <span className="text-[10px] font-mono text-achromatic-muted uppercase">
                          {splice.category} · {splice.endpoints} Endpoints
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron shrink-0">
                      {splice.reduction}
                    </span>
                  </div>

                  {/* Token Diet Comparison */}
                  <div className="mt-3 pt-2.5 border-t border-black/[0.05] dark:border-white/[0.05] flex items-center justify-between font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="line-through text-achromatic-muted/70 text-[11px]">
                        {splice.rawTokens.toLocaleString()} tok
                      </span>
                      <span className="text-saffron font-bold text-[12px]">
                        &rarr; {splice.thinTokens} tok
                      </span>
                    </div>

                    <code className="text-[11px] text-achromatic-muted">/{splice.name}</code>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2: Rightward Drift */}
        <div className="overflow-hidden py-1">
          <div className="animate-splice-right gap-4">
            {[...displayRow2, ...displayRow2].map((splice, idx) => {
              const isSelected = selectedSplice.name === splice.name;
              return (
                <div
                  key={`r2-${splice.name}-${idx}`}
                  onClick={() => setSelectedSplice(splice)}
                  className={`w-[290px] sm:w-[330px] p-4 transition-all duration-200 cursor-pointer border select-none ${
                    isSelected
                      ? 'border-saffron bg-saffron/[0.03] dark:bg-saffron/[0.06] ring-1 ring-saffron/50'
                      : 'border-black/[0.07] dark:border-white/[0.07] bg-achromatic-surface hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 border border-black/[0.06] dark:border-white/[0.08] bg-achromatic-elevated shrink-0">
                        {getMcpIcon(splice.name, "w-5 h-5")}
                      </div>
                      <div className="truncate">
                        <h4 className="font-sans font-bold text-sm text-achromatic-ink truncate">
                          {splice.title}
                        </h4>
                        <span className="text-[10px] font-mono text-achromatic-muted uppercase">
                          {splice.category} · {splice.endpoints} Endpoints
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron shrink-0">
                      {splice.reduction}
                    </span>
                  </div>

                  {/* Token Diet Comparison */}
                  <div className="mt-3 pt-2.5 border-t border-black/[0.05] dark:border-white/[0.05] flex items-center justify-between font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="line-through text-achromatic-muted/70 text-[11px]">
                        {splice.rawTokens.toLocaleString()} tok
                      </span>
                      <span className="text-saffron font-bold text-[12px]">
                        &rarr; {splice.thinTokens} tok
                      </span>
                    </div>

                    <code className="text-[11px] text-achromatic-muted">/{splice.name}</code>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Splice Workbench / Specimen Rack */}
      <div className="mx-auto max-w-7xl px-6 mt-10">
        <div className="border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-surface p-5 sm:p-7">
          {/* Active Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-black/[0.06] dark:border-white/[0.06]">
            <div className="flex items-center gap-4">
              <div className="p-2.5 border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-elevated">
                {getMcpIcon(selectedSplice.name, "w-8 h-8")}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-editorial text-2xl font-normal text-achromatic-ink">
                    {selectedSplice.title}
                  </h3>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 border border-saffron/40 bg-saffron/10 text-saffron">
                    {selectedSplice.reduction} Saved
                  </span>
                </div>
                <p className="text-xs font-mono text-achromatic-muted mt-0.5">
                  {selectedSplice.description}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Copy CLI */}
              <button
                type="button"
                onClick={() => handleCopyCommand(selectedSplice.name)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono border border-black/[0.1] dark:border-white/[0.1] bg-achromatic-elevated hover:border-achromatic-ink text-achromatic-ink transition"
              >
                {copiedCmd ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied npx command!</span>
                  </>
                ) : (
                  <>
                    <Terminal className="w-3.5 h-3.5 text-saffron" />
                    <span>npx @postpipe/splice serve {selectedSplice.name}</span>
                    <Copy className="w-3 h-3 text-achromatic-muted ml-1" />
                  </>
                )}
              </button>

              <Link
                href={`/playground?server=${selectedSplice.name}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold bg-saffron text-white hover:bg-saffron-hover transition"
              >
                <span>Playground</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href={`/store?q=${selectedSplice.name}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-black/[0.1] dark:border-white/[0.1] hover:text-saffron text-achromatic-ink transition"
              >
                <span>Store</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Side-by-Side Token Diet & Code Mode Comparator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
            {/* Left Stats Rail */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
              <div className="space-y-3 font-mono">
                <span className="text-[11px] font-bold text-achromatic-muted uppercase tracking-wider block">
                  Context Window Footprint
                </span>

                <div className="p-3 border border-red-500/20 bg-red-500/[0.04]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-red-500 font-bold">Raw OpenAPI Schema</span>
                    <span className="text-red-500 font-bold">{selectedSplice.rawTokens.toLocaleString()} tokens</span>
                  </div>
                  <div className="w-full h-1.5 bg-red-500/20 overflow-hidden">
                    <div className="h-full bg-red-500 w-full" />
                  </div>
                  <span className="text-[10px] text-achromatic-muted mt-1 block">
                    Exhausts 30% to 50% of turn 1 context window with raw JSON schemas.
                  </span>
                </div>

                <div className="p-3 border border-emerald-500/30 bg-emerald-500/[0.05]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-emerald-500 font-bold">Splice Thin Runtime</span>
                    <span className="text-emerald-500 font-bold">{selectedSplice.thinTokens} tokens</span>
                  </div>
                  <div className="w-full h-1.5 bg-emerald-500/20 overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[1%]" />
                  </div>
                  <span className="text-[10px] text-achromatic-muted mt-1 block">
                    Zero raw JSON dump. Only 3 universal runtime tools: search, describe, execute.
                  </span>
                </div>
              </div>

              {/* Quick Spec Tags */}
              <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] grid grid-cols-2 gap-2 text-center font-mono text-[11px]">
                <div className="p-2 border border-black/[0.06] dark:border-white/[0.06] bg-achromatic-elevated">
                  <span className="text-achromatic-muted block text-[10px]">TOTAL ENDPOINTS</span>
                  <strong className="text-achromatic-ink font-bold">{selectedSplice.endpoints}</strong>
                </div>
                <div className="p-2 border border-black/[0.06] dark:border-white/[0.06] bg-achromatic-elevated">
                  <span className="text-achromatic-muted block text-[10px]">SANDBOX LATENCY</span>
                  <strong className="text-saffron font-bold">&lt; 14ms</strong>
                </div>
              </div>
            </div>

            {/* Right: Code Mode vs Raw Schema Code Preview */}
            <div className="lg:col-span-8 flex flex-col border border-black/[0.08] dark:border-white/[0.08] bg-achromatic-bg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-black/[0.06] dark:border-white/[0.06] bg-achromatic-surface">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveViewMode('code')}
                    className={`px-3 py-1 text-xs font-mono transition ${
                      activeViewMode === 'code'
                        ? 'border border-saffron bg-saffron text-white font-bold'
                        : 'border border-transparent text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    Splice 1-Turn Code Mode (340 tok)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveViewMode('schema')}
                    className={`px-3 py-1 text-xs font-mono transition ${
                      activeViewMode === 'schema'
                        ? 'border border-red-500/40 bg-red-500/10 text-red-500 font-bold'
                        : 'border border-transparent text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    Raw Schema Bloat ({selectedSplice.rawTokens.toLocaleString()} tok)
                  </button>
                </div>

                <span className="text-[11px] font-mono text-achromatic-muted hidden sm:inline">
                  QuickJS Isolate Execution
                </span>
              </div>

              <div className="p-4 font-mono text-xs overflow-x-auto max-h-[220px]">
                {activeViewMode === 'code' ? (
                  <pre className="text-achromatic-ink leading-relaxed">
                    <code>{selectedSplice.sampleCode}</code>
                  </pre>
                ) : (
                  <pre className="text-red-500/80 leading-relaxed">
                    <code>{selectedSplice.rawSchemaSample}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
