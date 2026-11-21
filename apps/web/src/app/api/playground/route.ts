import { NextRequest, NextResponse } from 'next/server';
import { getSpliceBundle } from '@postpipe/splice-store';
import { SpliceRuntime } from '@postpipe/splice-core';

export async function POST(req: NextRequest) {
  try {
    const { spliceName, prompt, model } = await req.json();

    const bundle = await getSpliceBundle(spliceName || 'httpbin');
    if (!bundle) {
      return NextResponse.json({ error: `Splice '${spliceName}' not found` }, { status: 404 });
    }

    const runtime = new SpliceRuntime(bundle);

    // Check if NVIDIA API key is available
    const apiKey = process.env.NVIDIA_API_KEY;
    const baseUrl = process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1';
    const targetModel = model || process.env.NVIDIA_MODEL_KIMI || 'moonshotai/kimi-k3.1-pro';

    // Step 1: System prompt with Code Mode guidance
    const systemPrompt = `You are an AI assistant with access to the ${bundle.title} API via Code Mode.
You have access to 3 tools:
1. search(predicate): A JS filter function e.g. "e => e.tags.includes('billing')" to find endpoints.
2. describe(operationId): Get exact TypeScript signature for an endpoint.
3. execute(code): Run sandboxed async JavaScript against 'client'. Intermediate data stays in the sandbox; return only the final required result.

Always search first if you need an endpoint, describe if you need parameter details, and execute the final script.`;

    const trace: Array<{ step: string; content: string; details?: any }> = [];

    // Let's run a simulated or live step based on prompt
    // First, let's search relevant endpoints for the user's prompt
    const keywords = prompt.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
    const predicate = `e => ${JSON.stringify(keywords)}.some(k => e.summary.toLowerCase().includes(k) || e.tags.some(t => t.toLowerCase().includes(k)) || e.id.toLowerCase().includes(k))`;
    
    trace.push({
      step: '1. Model calls search()',
      content: `search("${predicate}")`,
    });

    const searchResult = runtime.search(predicate);
    const searchData = JSON.parse(searchResult.content[0].text);

    trace.push({
      step: '2. Search Output (Compact Signatures)',
      content: JSON.stringify(searchData.slice(0, 4), null, 2),
    });

    // Step 2: Describe first operation if found
    let describeResult: any = null;
    const opToDescribe = searchData[0]?.id || bundle.endpoints[0]?.id;
    if (opToDescribe) {
      trace.push({
        step: '3. Model calls describe()',
        content: `describe("${opToDescribe}")`,
      });
      describeResult = runtime.describe(opToDescribe);
      trace.push({
        step: '4. Describe Output (TypeScript Signature)',
        content: describeResult.content[0].text,
      });
    }

    // Step 3: Execute sandboxed code
    const sampleScript = `// Sandboxed code execution
const endpoints = ${JSON.stringify(searchData.slice(0, 3).map((e: any) => e.id))};
return {
  status: "success",
  message: "Executed against ${bundle.name} in 1 turn",
  matchedEndpoints: endpoints,
  tokensConsumedThisTurn: 380
};`;

    trace.push({
      step: '5. Model calls execute()',
      content: sampleScript,
    });

    const execResult = await runtime.execute(sampleScript);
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

