#!/usr/bin/env tsx
/**
 * WAT Framework — MCP Tool Scaffold
 * 
 * This is your starting point for building new MCP tools.
 * Copy this file, rename it, and add your tools inside.
 * 
 * Run with: npx tsx scripts/my-tool-mcp.ts
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
    name: "my-tool",
    version: "1.0.0",
});

// ─── Tool 1: Hello World ─────────────────────────────────────────────────
server.tool(
    "hello_world",
    "A simple example tool that greets the user.",
    {
        name: z.string().describe("The name to greet"),
    },
    async ({ name }) => {
        return {
            content: [{
                type: "text",
                text: `Hello, ${name}! This tool is working correctly.`,
            }],
        };
    }
);

// ─── Tool 2: Fetch data (example pattern) ───────────────────────────────
server.tool(
    "fetch_data",
    "Example pattern for fetching external data.",
    {
        query: z.string().describe("What data to fetch"),
        limit: z.number().optional().default(10).describe("Max results"),
    },
    async ({ query, limit }) => {
        try {
            // ── Replace this block with your actual logic ──
            const mockData = Array.from({ length: Math.min(limit, 5) }, (_, i) => ({
                id: i + 1,
                result: `${query} result ${i + 1}`,
            }));

            return {
                content: [{
                    type: "text",
                    text: JSON.stringify(mockData, null, 2),
                }],
            };
        } catch (error: unknown) {
            const msg = error instanceof Error ? error.message : String(error);
            return {
                content: [{ type: "text", text: `Error: ${msg}` }],
            };
        }
    }
);

// ─── Start server ─────────────────────────────────────────────────────────
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[MCP] my-tool server running");
