---
name: langsmith-fetch
description: Debug LangChain and LangGraph agents by fetching execution traces from LangSmith Studio. Use when debugging agent behavior, investigating errors, analyzing tool calls, checking memory operations, or examining agent performance. Automatically fetches recent traces and analyzes execution patterns. Requires langsmith-fetch CLI installed.
---

# LangSmith Fetch - Agent Debugging Skill

Debug LangChain and LangGraph agents by fetching execution traces directly from LangSmith Studio in your terminal.

## When to Use This Skill

Automatically activate when user mentions:
- "Debug my agent" or "What went wrong?"
- "Show me recent traces" or "What happened?"
- "Check for errors" or "Why did it fail?"
- "Analyze memory operations" or "Check LTM"
- "Review agent performance" or "Check token usage"
- "What tools were called?" or "Show execution flow"

## Prerequisites

### 1. Install langsmith-fetch
```bash
pip install langsmith-fetch
```

### 2. Set Environment Variables
```bash
export LANGSMITH_API_KEY="your_langsmith_api_key"
export LANGSMITH_PROJECT="your_project_name"
```

## Core Workflows

### Workflow 1: Quick Debug Recent Activity
```bash
langsmith-fetch traces --last-n-minutes 5 --limit 5 --format pretty
```

### Workflow 2: Deep Dive Specific Trace
```bash
langsmith-fetch trace <trace-id> --format json
```

### Workflow 3: Export Debug Session
```bash
SESSION_DIR="langsmith-debug/session-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$SESSION_DIR"
langsmith-fetch traces "$SESSION_DIR/traces" --last-n-minutes 30 --limit 50 --include-metadata
langsmith-fetch threads "$SESSION_DIR/threads" --limit 20
```

### Workflow 4: Error Detection
```bash
langsmith-fetch traces --last-n-minutes 30 --limit 50 --format json > recent-traces.json
grep -i "error\|failed\|exception" recent-traces.json
```

## Output Format Guide
- `--format pretty` — human-readable visual inspection
- `--format json` — detailed analysis, syntax-highlighted
- `--format raw` — piping to other commands, automation

## Advanced Features
- Time-Based Filtering: `--after "2025-12-24T13:00:00Z"` or `--last-n-minutes 60`
- Include Metadata: `--include-metadata`
- Concurrent Fetching: `--concurrent 10`

## Troubleshooting
- No traces found: Try longer timeframe, check environment vars, verify LANGCHAIN_TRACING_V2=true
- Project not found: Use `langsmith-fetch config set project "your-project-name"`
- Env vars not persisting: Add to ~/.bashrc or ~/.zshrc
