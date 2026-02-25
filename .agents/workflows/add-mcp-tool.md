---
description: How to add a new MCP tool to the WAT template
---

## Objective
Add a new deterministic tool that the AI agent can call via MCP.

## Steps

1. **Copy the scaffold**
   ```bash
   cp scripts/example-mcp.ts scripts/my-new-mcp.ts
   ```

2. **Implement your tools** in `scripts/my-new-mcp.ts`
   - Use `z.object({...})` for input validation
   - Return `{ content: [{ type: "text", text: "..." }] }`
   - Handle errors gracefully — return error text, don't throw

3. **Register in the chat route** (`src/app/api/chat/route.ts`)
   ```ts
   const MCP_SERVERS = {
       "my-new-tool": { command: "npx", args: ["tsx", "scripts/my-new-mcp.ts"] }
   };
   ```

4. **Test it**
   - Start dev server: `npm run dev`
   - Ask the agent to use your tool
   - Check server logs for `[Chat] MCP server "my-new-tool" failed` errors

5. **Document it** — add a row in CLAUDE.md's tool table

## Edge Cases
- If the MCP server crashes on startup, the tool is silently skipped (logged as warning)
- Use `console.error()` inside MCP scripts (stdout is reserved for MCP protocol)
- Long-running tools should handle timeouts gracefully
