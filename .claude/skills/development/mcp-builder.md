---
name: mcp-builder
description: "Create and scaffold MCP tools"
category: development
tokens_required: 50
tier: Free
api_key: WAT_API_KEY
---

# MCP Builder

Scaffold and create Model Context Protocol (MCP) tool servers. Generates TypeScript MCP servers with stdio transport.

## Usage

Describe the tool you want to build. The skill generates a complete MCP server with tool definitions, input schemas, and handler logic following the WAT framework conventions.

## Features

- Full MCP server scaffolding with `@modelcontextprotocol/sdk`
- Tool definition with Zod input validation
- Stdio transport setup for Claude integration
- Auto-registration in `api/chat/route.ts` MCP_SERVERS config
- Error handling and structured JSON responses
- Multi-tool server support

## Token Cost

50 tokens per invocation. Free tier users can scaffold MCP tools within their token balance.
