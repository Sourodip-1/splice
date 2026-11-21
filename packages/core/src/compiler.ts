import { parse as parseYaml } from 'yaml';
import {
  SpliceBundle,
  SpliceEndpoint,
  SpliceParameter,
  HttpMethod,
} from './types.js';
import { calculateTokenMetrics } from './calculator.js';

interface RawOpenApiDoc {
  openapi?: string;
  swagger?: string;
  info?: {
    title?: string;
    version?: string;
    description?: string;
  };
  servers?: Array<{ url: string; description?: string }>;
  host?: string;
  basePath?: string;
  schemes?: string[];
  paths?: Record<string, Record<string, any>>;
  components?: {
    schemas?: Record<string, any>;
  };
  definitions?: Record<string, any>;
}

export function parseSpec(rawInput: string | object): RawOpenApiDoc {
  if (typeof rawInput === 'object') {
    return rawInput as RawOpenApiDoc;
  }
  const trimmed = rawInput.trim();
  if (trimmed.startsWith('{')) {
    return JSON.parse(trimmed) as RawOpenApiDoc;
  }
  return parseYaml(trimmed) as RawOpenApiDoc;
}

export function compileToSplice(
  rawInput: string | object,
  bundleNameOverride?: string
): SpliceBundle {
  const spec = parseSpec(rawInput);
  const rawString = typeof rawInput === 'string' ? rawInput : JSON.stringify(rawInput);

  const title = spec.info?.title || bundleNameOverride || 'Splice API';
  const name =
    bundleNameOverride ||
    title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') ||
    'api';
  const version = spec.info?.version || '1.0.0';
  const description = spec.info?.description || `Splice Code Mode MCP server for ${title}`;

  // Determine base URL
  let baseUrl = 'https://api.example.com';
  if (spec.servers && spec.servers.length > 0 && spec.servers[0].url) {
    baseUrl = spec.servers[0].url;
  } else if (spec.host) {
    const scheme = spec.schemes && spec.schemes.length > 0 ? spec.schemes[0] : 'https';
    baseUrl = `${scheme}://${spec.host}${spec.basePath || ''}`;
  }

  const endpoints: SpliceEndpoint[] = [];
  const typeDefinitions: Record<string, string> = {};

  const paths = spec.paths || {};
  const httpMethods: HttpMethod[] = ['get', 'post', 'put', 'delete', 'patch', 'head', 'options'];

  for (const [path, pathItem] of Object.entries(paths)) {
    if (!pathItem || typeof pathItem !== 'object') continue;

    for (const method of httpMethods) {
      const op = pathItem[method];
      if (!op || typeof op !== 'object') continue;

      const id =
        op.operationId ||
        `${method}_${path.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '')}`;

      const summary = op.summary || op.description?.split('\n')[0] || `${method.toUpperCase()} ${path}`;
      const tags: string[] = Array.isArray(op.tags) ? op.tags : [];

      const parameters: SpliceParameter[] = [];
      const combinedParams = [
        ...(Array.isArray(pathItem.parameters) ? pathItem.parameters : []),
        ...(Array.isArray(op.parameters) ? op.parameters : []),
      ];

      for (const p of combinedParams) {
        if (!p || typeof p !== 'object' || !p.name) continue;
        parameters.push({
          name: p.name,
          in: p.in || 'query',
          required: Boolean(p.required),
          type: p.schema?.type || p.type || 'string',
          description: p.description?.split('\n')[0],
        });
      }

      // Compact Type Definition for describe()
      const paramsTs = parameters.length > 0
        ? `{\n${parameters.map(p => `    ${p.name}${p.required ? '' : '?'}: ${mapType(p.type)}; // in ${p.in}`).join('\n')}\n  }`
        : 'void';

      let bodyTs = 'void';
      if (op.requestBody?.content?.['application/json']?.schema) {
        bodyTs = renderSchemaToTs(op.requestBody.content['application/json'].schema);
      }

      const returnTs = `Promise<any>`;

      typeDefinitions[id] = `/** ${summary} */\nfunction ${id}(params: ${paramsTs}${bodyTs !== 'void' ? `, body: ${bodyTs}` : ''}): ${returnTs};`;

      endpoints.push({
        id,
        method,
        path,
        summary,
        tags,
        parameters,
        requestBodyType: bodyTs !== 'void' ? bodyTs : undefined,
        responseType: returnTs,
      });
    }
  }

  const metrics = calculateTokenMetrics(endpoints.length, rawString.length);

  return {
    name,
    version,
    title,
    description,
    baseUrl,
    endpoints,
    typeDefinitions,
    metrics,
    createdAt: new Date().toISOString(),
  };
}

function mapType(swaggerType: string): string {
  switch (swaggerType) {
    case 'integer':
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'array':
      return 'any[]';
    default:
      return 'string';
  }
}

function renderSchemaToTs(schema: any, depth = 0): string {
  if (depth > 2) return 'Record<string, any>';
  if (!schema || typeof schema !== 'object') return 'any';

  if (schema.$ref) {
    const parts = schema.$ref.split('/');
    return parts[parts.length - 1] || 'any';
  }

  if (schema.type === 'array') {
    return `${renderSchemaToTs(schema.items, depth + 1)}[]`;
  }

  if (schema.type === 'object' || schema.properties) {
    const props = schema.properties || {};
    const lines = Object.entries(props).map(([k, v]: [string, any]) => {
      const isReq = Array.isArray(schema.required) && schema.required.includes(k);
      return `    ${k}${isReq ? '' : '?'}: ${renderSchemaToTs(v, depth + 1)};`;
    });
    return `{\n${lines.join('\n')}\n  }`;
  }

  return mapType(schema.type);
}

