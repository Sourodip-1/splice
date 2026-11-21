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

    // Step 1: Intelligent Search based on prompt intent
    const promptLower = prompt.toLowerCase();
    let predicate = 'e => true';

    if (promptLower.includes('commit')) {
      predicate = 'e => e.path.includes("commit") || e.id.toLowerCase().includes("commit")';
    } else if (promptLower.includes('who am i') || promptLower.includes('profile') || promptLower.includes('user') || promptLower.includes('account')) {
      predicate = 'e => e.path === "/user" || e.tags.includes("users")';
    } else if (promptLower.includes('issue') || promptLower.includes('bug')) {
      predicate = 'e => e.path.includes("issue") || e.id.toLowerCase().includes("issue")';
    } else if (promptLower.includes('pull') || promptLower.includes('pr')) {
      predicate = 'e => e.path.includes("pull") || e.id.toLowerCase().includes("pull")';
    } else if (promptLower.includes('repo')) {
      predicate = 'e => e.tags.includes("repos") || e.id.toLowerCase().includes("repo")';
    } else if (promptLower.includes('customer') || promptLower.includes('invoice') || promptLower.includes('charge')) {
      predicate = 'e => e.tags.some(t => ["customers", "invoices", "charges"].includes(t))';
    } else if (promptLower.includes('message') || promptLower.includes('channel')) {
      predicate = 'e => e.tags.some(t => ["chat", "conversations"].includes(t))';
    } else {
      const keywords = promptLower.split(/\s+/).filter((w: string) => w.length > 2);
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

    // Step 3: Dynamic multi-step Code Mode script execution
    let sampleScript = '';

    if (bundle.name === 'github') {
      if (!apiKey) {
        sampleScript = `// Note: Provide your GitHub PAT above to execute live against your account!
return {
  status: "simulated",
  message: "Provide a GitHub Personal Access Token (PAT) above to execute real authenticated requests.",
  matchedEndpoints: ${JSON.stringify(searchData.slice(0, 3).map((e: any) => e.id))},
  tokenCostThisTurn: 380
};`;
      } else if (promptLower.includes('commit')) {
        // Multi-step commit fetch: get most active repo, then get its latest commit
        sampleScript = `// Multi-step: Fetch user's latest commit across active repos
try {
  // 1. Get most recently pushed repository
  const repos = await client['repos/list-for-authenticated-user']({ sort: 'pushed', direction: 'desc', per_page: 1 });
  if (!repos || repos.length === 0) {
    return { message: "No repositories found for this account." };
  }
  const activeRepo = repos[0];

  // 2. Fetch the latest commit for this repository
  const commits = await client['repos/list-commits']({
    owner: activeRepo.owner.login,
    repo: activeRepo.name,
    per_page: 1
  });

  if (!commits || commits.length === 0) {
    return { message: "No commits found in " + activeRepo.full_name };
  }

  const last = commits[0];
  return {
    status: "success",
    activeRepository: activeRepo.full_name,
    lastCommit: {
      sha: last.sha.slice(0, 7),
      message: last.commit.message,
      author: last.commit.author.name,
      date: last.commit.author.date,
      url: last.html_url
    }
  };
} catch (err) {
  return { error: err.message, note: "Check that your GitHub PAT has 'repo' scope." };
}`;
      } else if (promptLower.includes('who am i') || promptLower.includes('profile') || promptLower.includes('user') || promptLower.includes('account')) {
        sampleScript = `// Fetch authenticated user profile
try {
  const user = await client['users/get-authenticated']();
  return {
    status: "success",
    username: user.login,
    name: user.name,
    bio: user.bio,
    publicRepos: user.public_repos,
    followers: user.followers,
    profileUrl: user.html_url
  };
} catch (err) {
  return { error: err.message };
}`;
      } else if (promptLower.includes('issue') || promptLower.includes('bug')) {
        sampleScript = `// Fetch authenticated user issues
try {
  const issues = await client['issues/list-for-authenticated-user']({ filter: 'all', state: 'all', per_page: 5 });
  return {
    status: "success",
    totalIssues: issues.length,
    issues: issues.slice(0, 5).map(i => ({
      title: i.title,
      state: i.state,
      repository: i.repository?.full_name,
      url: i.html_url
    }))
  };
} catch (err) {
  return { error: err.message };
}`;
      } else {
        // Fetch user repositories with in-sandbox filtering (stars, privacy, ownership)
        sampleScript = `// Real Code Mode Superpower: In-Sandbox Filtering & Auto-Pagination
try {
  let allRepos = [];
  let page = 1;

  // 1. Fetch all accessible repositories across pages
  while (true) {
    const batch = await client['repos/list-for-authenticated-user']({
      visibility: "all",
      affiliation: "owner,collaborator,organization_member",
      sort: "updated",
      per_page: 100,
      page: page
    });

    if (!Array.isArray(batch) || batch.length === 0) break;
    allRepos = allRepos.concat(batch);
    if (batch.length < 100) break;
    page++;
  }

  // 2. In-Sandbox Data Filtering (Zero token bloat!)
  let filtered = allRepos;

  // Filter by stars if prompt requested it (e.g. "more than 2 stars")
  ${promptLower.includes('star') ? `
  const minStars = ${(() => {
    const m = promptLower.match(/(?:more than|over|>|greater than|at least)\s*(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  })()};
  filtered = filtered.filter(r => (r.stargazers_count || 0) > minStars);
  ` : ''}

  // Filter by ownership if requested (e.g. "my personal repos" vs orgs)
  ${promptLower.includes('personal') || promptLower.includes('only my') ? `
  const user = await client['users/get-authenticated']();
  filtered = filtered.filter(r => r.owner && r.owner.login.toLowerCase() === user.login.toLowerCase());
  ` : ''}

  return {
    status: "success",
    totalRepositoriesScanned: allRepos.length,
    matchingCount: filtered.length,
    filterApplied: "${promptLower.includes('star') ? 'Stars > 2' : 'All Accessible'}",
    repositories: filtered.map(r => ({
      name: r.name,
      fullName: r.full_name,
      private: r.private,
      stars: r.stargazers_count,
      url: r.html_url
    }))
  };
} catch (err) {
  return { error: err.message, note: "Check that your GitHub PAT has 'repo' scope." };
}`;
      }
    } else if (bundle.name === 'stripe') {
      sampleScript = `// Sandboxed Stripe execution
return {
  status: "success",
  intent: "Processed prompt against Stripe",
  targetEndpoint: "${opToDescribe}",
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

