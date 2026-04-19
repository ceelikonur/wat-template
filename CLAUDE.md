# WAT Template — Claude Agent Instructions

You're operating inside the **WAT framework** (Workflows, Agents, Tools). This template is designed to be pulled once and adapted into any product.

---

## The WAT Architecture

| Layer | Location | Role |
|-------|----------|------|
| **Workflows** | `.agents/workflows/` | Markdown SOPs — what to do and how |
| **Agent (You)** | — | Reads workflows, decides, delegates |
| **Tools** | `scripts/*.ts` | MCP servers — actual execution |

---

## Project Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Database**: Supabase (Postgres + RLS)
- **Auth**: NextAuth.js v5
- **AI SDK**: Vercel AI SDK v4+ (streaming, tool calls)
- **MCP**: `@modelcontextprotocol/sdk` — stdio transport
- **Styling**: Tailwind CSS v4

### Commands
```bash
npm run dev          # Dev server
npm run watcher      # Start agent watcher (separate terminal)
npx tsc --noEmit     # Type check
npm run build        # Production build
```

---

## Agent Watcher (Multi-Agent Delegation)

The `agent-watcher.mjs` watches `.agents/state.json`. Send tasks to Claude CLI like this:

```json
{
  "status": "PENDING_CLAUDE",
  "task_id": "unique_task_id",
  "instruction": "Your precise instruction here",
  "result_payload": ""
}
```

> ⚠️ `status` MUST be `"PENDING_CLAUDE"` — the watcher ignores everything else.

Watcher transitions: `PENDING_CLAUDE` → `PROCESSING` → `COMPLETED` / `FAILED`

---

## Skills System Setup

First-time setup is interactive and easy:

```bash
bun scripts/setup-skills.ts
```

This wizard will:
1. Ask about your workflow (3 questions)
2. Generate optimized configuration
3. Show next steps

**Why setup matters**:
- Tunes pattern detection to your frequency
- Optimizes token usage (optional Claude API)
- Sets security limits and budgets

### After Setup

```bash
# Start using skills
bun .agents/skill-builder/orchestrator.ts analyze    # Detect patterns
bun .agents/skill-builder/orchestrator.ts generate   # Create skills
bun .agents/skill-builder/orchestrator.ts approve {name}  # Activate
/{skill-name}                                        # Use skill
```

**Cost**: ~$0.03-0.06/month (with Smart + Token-Efficient mode)
**Free**: Pattern detection and skill generation (always local)

See `.claude/SETUP_WIZARD.md` for detailed guide.

---

## Database

Run `sql/schema.sql` to initialize the database. Tables:

| Table | Purpose |
|-------|---------|
| `users` | Auth, `token_balance`, `subscription_tier` |
| `user_integrations` | Encrypted OAuth tokens per provider |

### Token / Tier System
- Tiers: `"Free"` | `"Pro"` | `"Enterprise"`
- `token_balance`: deducted per AI call
- **402 responses** return structured JSON with `actions` (upgrade URLs)

---

## Adding an MCP Tool

1. Copy `scripts/example-mcp.ts`
2. Rename and implement your tools
3. Register it in `src/app/api/chat/route.ts` → `MCP_SERVERS`:

```ts
const MCP_SERVERS = {
    "my-tool": { command: "npx", args: ["tsx", "scripts/my-tool-mcp.ts"] }
};
```

---

## Code Standards

- **TypeScript strictly** — `strict: true`, no `any`
- **Tailwind only** — no custom CSS
- **Error responses** — always structured JSON with `error`, `message`, `actions`
- **Secrets** — `.env.local` only, never committed (see `.env.example`)
- **Encryption** — use `src/lib/encryption.ts` for all tokens

---

## File Structure

```
src/
  app/
    api/chat/           # AI chat route (auth + token gate + MCP)
    dashboard/agent/    # Chat UI with token error banner
  lib/
    supabase.ts         # Admin client singleton
    encryption.ts       # AES-256 helpers
    db/users.ts         # Token balance, tier, upsert
scripts/
  agent-watcher.mjs     # Multi-agent orchestrator
  example-mcp.ts        # MCP tool scaffold — copy & adapt
.agents/
  state.json            # Watcher task queue
  workflows/            # Markdown SOPs
sql/
  schema.sql            # Database schema
.env.example            # Env var template
```
