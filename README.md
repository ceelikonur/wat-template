# WAT Template 🤖

A production-ready Next.js template built on the **WAT framework** (Workflows, Agents, Tools) — the architecture that separates AI reasoning from deterministic execution.

## What's Included

| Feature | Details |
|---------|---------|
| **AI Chat** | Multi-provider (OpenAI, Anthropic, Gemini) with streaming |
| **MCP Tools** | Model Context Protocol — add deterministic tools in minutes |
| **Agent Watcher** | Multi-agent orchestration via `state.json` |
| **Token System** | Per-user token balance with tier gating (Free/Pro/Enterprise) |
| **Auth** | NextAuth.js v5 — OAuth + session management |
| **Database** | Supabase (Postgres + RLS) |
| **Encryption** | AES-256-GCM for storing OAuth tokens |
| **CLAUDE.md** | Full agent instructions — Claude knows this codebase on first read |

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/your-org/wat-template.git my-project
cd my-project
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in NEXTAUTH_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ENCRYPTION_MASTER_KEY

# 3. Initialize database (run sql/schema.sql in Supabase SQL editor)

# 4. Start development
npm run dev                    # Next.js dev server
npm run watcher               # Agent watcher (separate terminal)
```

## Adding Your First Tool

```bash
cp scripts/example-mcp.ts scripts/my-tool-mcp.ts
# Implement your tools, then register in src/app/api/chat/route.ts
```

See `.agents/workflows/add-mcp-tool.md` for full steps.

## Delegating Tasks to Claude

Write to `.agents/state.json`:

```json
{
  "status": "PENDING_CLAUDE",
  "task_id": "create-db-table",
  "instruction": "Use the Supabase MCP to run: CREATE TABLE ...",
  "result_payload": ""
}
```

The watcher picks it up, runs Claude CLI with MCP access, and writes the result back.

## Architecture

```
WAT Framework
├── Workflows (.agents/workflows/)   ← What to do and how
├── Agent (Claude)                   ← Intelligent coordination  
└── Tools (scripts/*-mcp.ts)        ← Deterministic execution
```

## Tech Stack

- **Next.js 15** — App Router, TypeScript
- **Supabase** — Postgres, Auth, RLS
- **NextAuth.js v5** — Session management
- **Vercel AI SDK** — Streaming, tool calls
- **MCP SDK** — `@modelcontextprotocol/sdk`
- **Tailwind CSS v4**

---

> Pull once. Build anything.
