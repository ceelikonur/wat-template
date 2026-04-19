# Custom Claude Agents

This directory contains configurations for custom Claude agents that can be spawned for specific tasks.

## Structure

Each agent is a subdirectory with:
- `agent.json` — Agent configuration
- `instructions.md` — Agent-specific instructions
- `tools.json` — Tools available to this agent (optional)

## Example Agent Config

```json
{
  "name": "mcp-builder",
  "description": "Specialized agent for creating MCP tools",
  "model": "claude-opus-4-6",
  "tools": ["bash", "read", "write", "glob", "grep"]
}
```

## When to Use Custom Agents

- **Specialized tasks**: Agent has specific expertise (e.g., testing, documentation)
- **Long-running processes**: Isolate work from main context
- **Parallel work**: Multiple agents working simultaneously
- **Skill delegation**: Offload repetitive work to focused agent

## Available Agent Types

- `mcp-builder` — Creates MCP tools and registers them
- `workflow-author` — Writes and refines workflow SOPs
- `tester` — Runs tests and validates changes
- `deployer` — Handles builds and deployments
