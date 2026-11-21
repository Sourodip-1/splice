import { SpliceTokenMetrics } from './types.js';

/**
 * Calculates realistic token footprint metrics comparing
 * traditional full-schema MCP vs. Splice 3-tool Code Mode.
 */
export function calculateTokenMetrics(
  endpointCount: number,
  rawSpecStringLength?: number
): SpliceTokenMetrics {
  // Splice Fixed Tools: search (~130 tokens) + describe (~110 tokens) + execute (~140 tokens)
  const SPLICE_FIXED_SCHEMA_TOKENS = 380;

  // Traditional MCP converts each endpoint to an individual tool definition
  // with full JSON Schema (properties, types, descriptions, nested objects).
  // Real-world average across Stripe, GitHub, Cloudflare, Linear is ~320-550 tokens per endpoint.
  let estimatedTokensPerEndpoint = 380;
  if (rawSpecStringLength && endpointCount > 0) {
    // Rough heuristic: JSON specs compress into tool schemas at ~1 token per 3.8 characters
    const estimatedRawTokens = Math.floor(rawSpecStringLength / 3.8);
    estimatedTokensPerEndpoint = Math.min(
      600,
      Math.max(250, Math.floor(estimatedRawTokens / endpointCount))
    );
  }

  const nativeMcpTokens = endpointCount * estimatedTokensPerEndpoint;
  const spliceMcpTokens = SPLICE_FIXED_SCHEMA_TOKENS;
  const savedTokens = Math.max(0, nativeMcpTokens - spliceMcpTokens);
  const reductionPercent = nativeMcpTokens > 0
    ? Number(((savedTokens / nativeMcpTokens) * 100).toFixed(1))
    : 0;

  return {
    nativeMcpTokens,
    spliceMcpTokens,
    savedTokens,
    reductionPercent,
    endpointCount,
  };
}

