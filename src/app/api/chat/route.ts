import { streamText, convertToModelMessages } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { auth } from '@/lib/auth';
import { getUserTokenBalance, deductUserTokens, getUserTier } from '@/lib/db/users';
import { jsonSchema } from 'ai';
import type { Tool, ToolSet } from 'ai';
import path from 'path';

// ─── MCP Server registry ──────────────────────────────────────────────────
// Add your MCP servers here. Each entry spawns a local stdio MCP process.
const MCP_SERVERS: Record<string, { command: string; args: string[]; env?: Record<string, string> }> = {
    "wat-integrations": {
        command: "npx",
        args: ["tsx", "scripts/wat-integrations-mcp.ts"],
    },
};

export async function POST(req: Request) {
    // ─── Auth ─────────────────────────────────────────────────────────────
    const session = await auth();
    if (!session?.user?.id) {
        return new Response('Unauthorized', { status: 401 });
    }

    const { messages: uiMessages, provider = 'openai' } = await req.json();
    const messages = await convertToModelMessages(uiMessages);
    const userId = session.user.id;

    // ─── Token gate ───────────────────────────────────────────────────────
    const [tokenBalance, userTier] = await Promise.all([
        getUserTokenBalance(userId),
        getUserTier(userId),
    ]);

    if (tokenBalance <= 0) {
        return new Response(JSON.stringify({
            error: 'insufficient_tokens',
            message: "You've run out of tokens for this month.",
            current_balance: 0,
            current_plan: userTier,
            actions: [
                { label: 'Upgrade Plan', url: '/pricing' },
                { label: 'View Usage', url: '/dashboard/usage' },
            ],
        }), { status: 402, headers: { 'Content-Type': 'application/json' } });
    }

    // ─── Model selection ──────────────────────────────────────────────────
    let model;
    if (provider === 'anthropic') {
        const key = req.headers.get('x-api-key') || process.env.ANTHROPIC_API_KEY || '';
        model = createAnthropic({ apiKey: key })('claude-sonnet-4-5');
    } else if (provider === 'gemini') {
        const key = req.headers.get('x-api-key') || process.env.GEMINI_API_KEY || '';
        model = createGoogleGenerativeAI({ apiKey: key })('gemini-2.5-flash');
    } else {
        // Default: OpenAI
        const key = req.headers.get('x-api-key') || process.env.OPENAI_API_KEY || '';
        model = createOpenAI({ apiKey: key })('gpt-4o');
    }

    // ─── MCP Tool loading ─────────────────────────────────────────────────
    const tools: ToolSet = {};
    const mcpClients: Client[] = [];

    for (const [name, config] of Object.entries(MCP_SERVERS)) {
        try {
            const client = new Client({ name: `wat-${name}`, version: '1.0.0' }, { capabilities: {} });
            const transport = new StdioClientTransport({
                command: config.command,
                args: config.args,
                env: { ...process.env as Record<string, string>, ...config.env, ...(name === "wat-integrations" ? { WAT_USER_ID: userId } : {}) },
                cwd: path.join(process.cwd()),
            });
            await client.connect(transport);

            const { tools: serverTools } = await client.listTools();
            for (const toolDef of serverTools) {
                const schemaInput = toolDef.inputSchema as Record<string, unknown>;
                tools[toolDef.name] = {
                    description: toolDef.description,
                    parameters: jsonSchema(schemaInput),
                    execute: async (args: Record<string, unknown>) => {
                        const result = await client.callTool({ name: toolDef.name, arguments: args });
                        return result.content;
                    },
                } as Tool;
            }
            mcpClients.push(client);
        } catch (err) {
            console.warn(`[Chat] MCP server "${name}" failed to load:`, err);
        }
    }

    // ─── Stream response ──────────────────────────────────────────────────
    const result = streamText({
        model,
        messages,
        tools,
        system: `You are a helpful AI assistant. You have access to tools via MCP servers. Use them when needed.`,
        maxSteps: 10,
        onFinish: async ({ usage }) => {
            // Deduct tokens based on usage
            const cost = Math.ceil((usage?.totalTokens ?? 0) / 100);
            if (cost > 0) {
                await deductUserTokens(userId, cost).catch(console.warn);
            }
            // Cleanup MCP clients
            for (const client of mcpClients) {
                client.close().catch(() => { });
            }
        },
    });

    return result.toDataStreamResponse();
}
