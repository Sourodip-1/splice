# Splice by Postpipe (`splice.postpipe.in`)

> **The Registry & Engine for Thin MCPs.**  
> Turn any API into an ultra-lean Code Mode Model Context Protocol (MCP) server consuming **under 380 tokens of context** (slashing 95%–99.9% of context window bloat).

---

## ⚡ The Problem: Traditional MCP vs. Scale

In traditional MCP setups, an AI agent connects to an MCP server, and **every available tool schema is dumped into the context window**:
* **Stripe API (612 endpoints):** ~367,000 tokens per turn
* **GitHub API (845 endpoints):** ~507,000 tokens per turn
* **Slack API (174 endpoints):** ~104,000 tokens per turn

Half of your model's context window is destroyed before you even ask your question, leading to hallucinations, massive inference bills, and slow response times.

---

## 🚀 The Solution: The 3-Tool Code Mode Protocol

Splice replaces hundreds of rigid tool schemas with **only 3 fixed tools** totaling **~380 tokens**:

```
┌─────────────────────────────────────────────────────────────┐
│                      SPLICE PROTOCOL                        │
│                                                             │
│  1. search(predicate)                                       │
│     -> JS filter arrow function e.g. "e => e.tags.includes('billing')"
│     -> Returns compact ID + one-line description (<150 tok) │
│                                                             │
│  2. describe(operationId)                                   │
│     -> Returns precise TS signature for JUST that endpoint  │
│                                                             │
│  3. execute(code)                                           │
│     -> Evaluates script against sandboxed SDK instance      │
└─────────────────────────────────────────────────────────────┘
Total Protocol Schema Footprint: ~380 tokens (99.9% reduction)
```

Furthermore, the model can write loops, pagination, and data filters **inside the sandbox in a single execution step**, eliminating dozens of intermediate round-trips!

---

## 📦 Monorepo Architecture

```
splice/
├── packages/
│   ├── core/       # @postpipe/splice-core: OpenAPI compiler, token calculator, 3-tool runtime
│   ├── store/      # @postpipe/splice-store: Autonomous crawler & pre-compiled bundles
│   │   └── bundles/  # stripe.json, github.json, slack.json, resend.json, httpbin.json
│   └── cli/        # @postpipe/splice: Air-gapped local CLI (`splice serve`)
└── apps/
    └── web/        # @postpipe/splice-web: Next.js 15 Web Platform (splice.postpipe.in)
```

---

## 🛠️ Quick Start

### 1. Run the Local Air-Gapped CLI
Serve any local or remote OpenAPI spec with zero data leaving your machine:

```bash
# Serve pre-compiled public API (e.g. Stripe, GitHub, Slack)
npx @postpipe/splice serve stripe --port 8080

# Serve your own internal company API spec
npx @postpipe/splice serve ./internal-api.json --port 8080
```

Add to your **Cursor** (`settings.json`) or **Claude Desktop** (`claude_desktop_config.json`):
```json
{
  "mcpServers": {
    "my-api": {
      "url": "http://localhost:8080/mcp"
    }
  }
}
```

### 2. Run the Autonomous Store Seeder
Crawl and compile the latest OpenAPI specs from APIs.guru:

```bash
npm run seed --workspace=@postpipe/splice-store
```

### 3. Run the Web Platform (`splice.postpipe.in`)
```bash
npm run dev:web
```
Open [http://localhost:3000](http://localhost:3000) to view:
* **Token Diet Calculator:** Drag & drop any `openapi.json` to see instant token savings.
* **Public Store:** Browse and install pre-compiled Splices in 1 click.
* **Agent Playground:** Test live Code Mode execution.
* **MCP Endpoints:** Direct HTTP/SSE endpoints at `/api/mcp/[slug]`.

---

## 🧪 Testing

```bash
npm test --workspace=@postpipe/splice-core
```

---

## 📄 License
Apache-2.0 © [Postpipe](https://postpipe.in)

