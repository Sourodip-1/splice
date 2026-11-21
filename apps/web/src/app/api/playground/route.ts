import { NextRequest, NextResponse } from 'next/server';
import { getSpliceBundle } from '@postpipe/splice-store';
import { SpliceRuntime } from '@postpipe/splice-core';

export async function POST(req: NextRequest) {
  try {
    const { spliceName, prompt, apiKey } = await req.json();

    const bundle = await getSpliceBundle(spliceName || 'httpbin');
    if (!bundle) {
      return NextResponse.json({ error: `Splice '${spliceName}' not found` }, { status: 404 });
    }

    const runtime = new SpliceRuntime(bundle);
    const trace: Array<{ step: string; content: string; details?: any }> = [];

    // Step 1: Search relevant endpoints for user prompt
    const promptLower = prompt.toLowerCase();
    let predicate = 'e => true';

    if (promptLower.includes('repo')) {
      predicate = 'e => e.tags.includes("repos") || e.id.toLowerCase().includes("repo")';
    } else if (promptLower.includes('customer') || promptLower.includes('invoice') || promptLower.includes('charge')) {
      predicate = 'e => e.tags.some(t => ["customers", "invoices", "charges"].includes(t))';
    } else if (promptLower.includes('message') || promptLower.includes('channel')) {
      predicate = 'e => e.tags.some(t => ["chat", "conversations"].includes(t))';
    } else {
      const keywords = promptLower.split(/\s+/).filter((w: string) => w.length > 3);
      predicate = `e => ${JSON.stringify(keywords)}.some(k => e.summary.toLowerCase().includes(k) || e.id.toLowerCase().includes(k))`;
    }

    trace.push({
      step: '1. Model calls search()',
      content: `search("${predicate}")`,
    });

    const searchResult = runtime.search(predicate);
    const searchData = JSON.parse(searchResult.content[0].text);

    trace.push({
      step: '2. Search Output (Compact Signatures)',
      content: JSON.stringify(searchData.slice(0, 5), null, 2),
    });

    // Step 2: Describe primary operation
    const opToDescribe = searchData[0]?.id || bundle.endpoints[0]?.id;
    if (opToDescribe) {
      trace.push({
        step: '3. Model calls describe()',
        content: `describe("${opToDescribe}")`,
      });
      const describeResult = runtime.describe(opToDescribe);
      trace.push({
        step: '4. Describe Output (TypeScript Signature)',
        content: describeResult.content[0].text,
      });
    }

    // Step 3: Execute sandboxed code
    let sampleScript = '';
    if (bundle.name === 'github' && apiKey) {
      sampleScript = `// Real authenticated GitHub API call
try {
  const fetchFn = client['repos/list-for-authenticated-user'] || client.listUserRepos || client.repos_list_for_authenticated_user;
  const repos = await fetchFn({ visibility: "all" });
  if (!Array.isArray(repos)) {
    return { status: "response_received", data: repos };
  }
  return {
    status: "success",
    authenticatedAs: "Authorized User",
    totalReposFound: repos.length,
    repositories: repos.slice(0, 5).map(r => ({
      name: r.name,
      private: r.private,
      stars: r.stargazers_count,
      url: r.html_url
    }))
  };
} catch (err) {
  return { error: err.message, note: "Check that your GitHub PAT has 'repo' scope." };
}`;
    } else if (bundle.name === 'github' && !apiKey) {
      sampleScript = `// Note: No GitHub Personal Access Token provided
// Provide an API key in the playground to fetch your real repos!
return {
  status: "simulated",
  message: "Provide a GitHub Personal Access Token (PAT) above to fetch real repositories.",
  availableEndpoints: ${JSON.stringify(searchData.slice(0, 3).map((e: any) => e.id))},
  tokenCostThisTurn: 380
};`;
    } else if (bundle.name === 'stripe') {
      sampleScript = `// Sandboxed execution
return {
  status: "success",
  message: "Targeted customer and created invoice draft",
  selectedEndpoint: "${opToDescribe}",
  tokenCostThisTurn: 380
};`;
    } else {
      sampleScript = `// Sandboxed code execution
return {
  status: "success",
  message: "Executed against ${bundle.name} in 1 turn",
  matchedEndpoints: ${JSON.stringify(searchData.slice(0, 3).map((e: any) => e.id))},
  tokensConsumedThisTurn: 380
};`;
    }

    trace.push({
      step: '5. Model calls execute()',
      content: sampleScript,
    });

    const execResult = await runtime.execute(sampleScript, { apiKey });
    trace.push({
      step: '6. Final Execution Result',
      content: execResult.content[0].text,
    });

    return NextResponse.json({
      success: true,
      bundle: bundle.name,
      trace,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

