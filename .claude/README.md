# .claude — Claude Code Configuration

This directory contains configuration and skills for automating repetitive tasks in the WAT framework.

## Structure

```
.claude/
├── config.json          # Claude configuration
├── keybindings.json     # Keyboard shortcuts
├── README.md            # This file
├── agents/              # Custom Claude agents
├── skills/              # Reusable skills (user-invocable)
└── memory/              # Persistent memory across sessions
    └── MEMORY.md        # Project-specific notes
```

## Available Skills

Use `/skill-name` in Claude Code to invoke:

- `/setup-mcp` — Create a new MCP tool from template
- `/add-workflow` — Generate a new workflow markdown
- `/sync-state` — Update agent watcher state
- `/check-types` — Run TypeScript type checking
- `/init-env` — Initialize `.env.local` from template

## Adding New Skills

1. Create a script in `skills/`
2. Use TypeScript or shell script
3. Export as executable
4. Reference in `config.json`

## Memory

Persistent notes across sessions go in `memory/MEMORY.md`. Update with:
- Project patterns and conventions
- Debugging insights
- Architecture decisions
- User preferences
