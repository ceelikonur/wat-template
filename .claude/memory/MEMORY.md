# WAT Template — Project Memory

## Project Overview
- **Framework**: WAT (Workflows, Agents, Tools)
- **Stack**: Next.js 15, Supabase, NextAuth v5, Vercel AI SDK v4+
- **Date Created**: 2026-02-27

## Key Systems

### Self-Improving Skills Architecture
- **File**: `.agents/skill-builder/`
- **Purpose**: Auto-detect repetitive tasks and generate skills
- **Components**:
  - `analyzer.ts` — Pattern detection engine
  - `generator.ts` — Skill template creator
  - `orchestrator.ts` — Main CLI coordinator
  - `workflow.md` — Complete workflow documentation
- **Quick start**: `bun .agents/skill-builder/orchestrator.ts analyze`
- **Documentation**: `.claude/SKILLS.md`

### Key Patterns

#### MCP Tool Creation
- Template: `scripts/example-mcp.ts`
- Register in: `src/app/api/chat/route.ts` under `MCP_SERVERS`
- Pattern: Export `run()` function with tool definitions

#### Workflow Organization
- Location: `.agents/workflows/`
- Format: Markdown SOPs (Standard Operating Procedures)
- Purpose: Describe what to do and how

#### Agent Task Queue
- File: `.agents/state.json`
- Watched by: `agent-watcher.mjs`
- Status must be: `"PENDING_CLAUDE"` for watcher to process

## Database
- Schema: `sql/schema.sql`
- Key tables: `users`, `user_integrations`
- Token system: `token_balance` per user, `subscription_tier`

## Development Commands
```bash
npm run dev          # Dev server
npm run watcher      # Agent watcher
npx tsc --noEmit    # Type check
npm run build        # Production build

# Skill builder commands (token-efficient)
bun .agents/skill-builder/orchestrator.ts analyze     # Detect patterns (FREE)
bun .agents/skill-builder/orchestrator.ts generate    # Create skills (FREE)
bun .agents/skill-builder/orchestrator.ts approvals   # Review pending (FREE)
bun .agents/skill-builder/orchestrator.ts approve {name}  # Activate skill (FREE)
bun .agents/skill-builder/claude-enhancer.ts schedule # Optional Claude enhancement (~$0.03/mo)
bun .agents/skill-builder/claude-enhancer.ts stats    # Token tracking (FREE)
```

## Token Optimization
- **Local analysis**: FREE (pure algorithm)
- **Skill generation**: FREE (template-based)
- **Claude enhancement**: Optional (~$0.03-0.10/month for high-value candidates)
- **See**: `.claude/TOKEN_OPTIMIZATION.md` for detailed breakdown

## Security Notes
- Store secrets in `.env.local` only (never commit)
- Use `src/lib/encryption.ts` for token encryption
- TypeScript strict mode enforced
- All API responses: structured JSON with `error`, `message`, `actions`
