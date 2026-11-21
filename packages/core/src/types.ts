export type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch' | 'head' | 'options';

export interface SpliceParameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'cookie';
  required: boolean;
  type: string;
  description?: string;
}

export interface SpliceEndpoint {
  id: string; // operationId or generated method_path
  method: HttpMethod;
  path: string;
  summary: string;
  tags: string[];
  parameters: SpliceParameter[];
  requestBodyType?: string;
  responseType?: string;
}

export interface SpliceTokenMetrics {
  nativeMcpTokens: number;
  spliceMcpTokens: number;
  savedTokens: number;
  reductionPercent: number;
  endpointCount: number;
}

export interface SpliceBundle {
  name: string;
  version: string;
  title: string;
  description: string;
  baseUrl: string;
  endpoints: SpliceEndpoint[];
  typeDefinitions: Record<string, string>; // operationId -> TypeScript definition
  metrics: SpliceTokenMetrics;
  createdAt: string;
}

export interface McpTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export interface McpCallResult {
  content: Array<{
    type: 'text';
    text: string;
  }>;
  isError?: boolean;
}

export interface CommunityMcp {
  id: string;
  slug: string;
  title: string;
  description: string;
  githubUrl?: string;
  installCmd?: string;
  category?: string;
  source?: string;
  stars?: number;
  createdAt?: string;
}


