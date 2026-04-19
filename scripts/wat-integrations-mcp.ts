#!/usr/bin/env tsx
/**
 * WAT Framework — Integrations MCP Server
 *
 * Provides tools for Slack, GitHub, Gmail, HubSpot, Notion, Linear,
 * Google Calendar, Stripe, SendGrid, and Amplitude.
 *
 * OAuth tokens are fetched from the DB via getDecryptedToken.
 * API-key-only providers read from environment variables.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { getDecryptedToken } from "../src/lib/db/integrations";

const USER_ID = process.env.WAT_USER_ID ?? "";

function errorContent(msg: string) {
    return {
        content: [{ type: "text" as const, text: JSON.stringify({ error: msg }) }],
        isError: true,
    };
}

function jsonContent(data: unknown) {
    return {
        content: [{ type: "text" as const, text: JSON.stringify(data) }],
    };
}

// ─── Helper: get OAuth token ─────────────────────────────────────────────────
async function getToken(provider: string): Promise<string> {
    if (!USER_ID) throw new Error("WAT_USER_ID not set");
    return getDecryptedToken(USER_ID, provider);
}

// ─── Tool definitions ────────────────────────────────────────────────────────

const TOOLS = [
    // Slack
    {
        name: "slack_post_message",
        description: "Post a message to a Slack channel",
        inputSchema: {
            type: "object" as const,
            properties: {
                channel: { type: "string", description: "Channel ID or name" },
                text: { type: "string", description: "Message text" },
            },
            required: ["channel", "text"],
        },
    },
    {
        name: "slack_send_dm",
        description: "Send a direct message to a Slack user by email",
        inputSchema: {
            type: "object" as const,
            properties: {
                email: { type: "string", description: "User's email address" },
                text: { type: "string", description: "Message text" },
            },
            required: ["email", "text"],
        },
    },
    {
        name: "slack_list_channels",
        description: "List Slack channels",
        inputSchema: { type: "object" as const, properties: {} },
    },
    // GitHub
    {
        name: "github_create_issue",
        description: "Create a GitHub issue",
        inputSchema: {
            type: "object" as const,
            properties: {
                owner: { type: "string", description: "Repository owner" },
                repo: { type: "string", description: "Repository name" },
                title: { type: "string", description: "Issue title" },
                body: { type: "string", description: "Issue body" },
                labels: { type: "array", items: { type: "string" }, description: "Labels" },
            },
            required: ["owner", "repo", "title", "body"],
        },
    },
    {
        name: "github_list_issues",
        description: "List GitHub issues for a repository",
        inputSchema: {
            type: "object" as const,
            properties: {
                owner: { type: "string", description: "Repository owner" },
                repo: { type: "string", description: "Repository name" },
                state: { type: "string", description: "Issue state: open, closed, all" },
                labels: { type: "string", description: "Comma-separated label names" },
            },
            required: ["owner", "repo"],
        },
    },
    {
        name: "github_create_pr",
        description: "Create a GitHub pull request",
        inputSchema: {
            type: "object" as const,
            properties: {
                owner: { type: "string", description: "Repository owner" },
                repo: { type: "string", description: "Repository name" },
                title: { type: "string", description: "PR title" },
                head: { type: "string", description: "Head branch" },
                base: { type: "string", description: "Base branch" },
                body: { type: "string", description: "PR body" },
            },
            required: ["owner", "repo", "title", "head", "base"],
        },
    },
    // Gmail
    {
        name: "gmail_send",
        description: "Send an email via Gmail",
        inputSchema: {
            type: "object" as const,
            properties: {
                to: { type: "string", description: "Recipient email" },
                subject: { type: "string", description: "Email subject" },
                body: { type: "string", description: "Email body (plain text)" },
            },
            required: ["to", "subject", "body"],
        },
    },
    {
        name: "gmail_list",
        description: "List Gmail messages",
        inputSchema: {
            type: "object" as const,
            properties: {
                query: { type: "string", description: "Gmail search query" },
                maxResults: { type: "number", description: "Max results to return" },
            },
        },
    },
    // HubSpot
    {
        name: "hubspot_create_contact",
        description: "Create a HubSpot contact",
        inputSchema: {
            type: "object" as const,
            properties: {
                email: { type: "string", description: "Contact email" },
                firstName: { type: "string", description: "First name" },
                lastName: { type: "string", description: "Last name" },
            },
            required: ["email"],
        },
    },
    {
        name: "hubspot_search_contacts",
        description: "Search HubSpot contacts",
        inputSchema: {
            type: "object" as const,
            properties: {
                query: { type: "string", description: "Search query" },
            },
            required: ["query"],
        },
    },
    {
        name: "hubspot_create_deal",
        description: "Create a HubSpot deal",
        inputSchema: {
            type: "object" as const,
            properties: {
                dealName: { type: "string", description: "Deal name" },
                stage: { type: "string", description: "Deal stage" },
                amount: { type: "number", description: "Deal amount" },
            },
            required: ["dealName", "stage"],
        },
    },
    // Notion
    {
        name: "notion_create_page",
        description: "Create a Notion page",
        inputSchema: {
            type: "object" as const,
            properties: {
                parentId: { type: "string", description: "Parent page or database ID" },
                title: { type: "string", description: "Page title" },
                content: { type: "string", description: "Page content (plain text)" },
            },
            required: ["parentId", "title"],
        },
    },
    {
        name: "notion_query_database",
        description: "Query a Notion database",
        inputSchema: {
            type: "object" as const,
            properties: {
                databaseId: { type: "string", description: "Database ID" },
                filter: { type: "object", description: "Notion filter object" },
            },
            required: ["databaseId"],
        },
    },
    // Linear
    {
        name: "linear_create_issue",
        description: "Create a Linear issue",
        inputSchema: {
            type: "object" as const,
            properties: {
                teamId: { type: "string", description: "Team ID" },
                title: { type: "string", description: "Issue title" },
                description: { type: "string", description: "Issue description" },
                priority: { type: "number", description: "Priority (0-4)" },
            },
            required: ["teamId", "title"],
        },
    },
    // Google Calendar
    {
        name: "google_calendar_create_event",
        description: "Create a Google Calendar event",
        inputSchema: {
            type: "object" as const,
            properties: {
                calendarId: { type: "string", description: "Calendar ID" },
                summary: { type: "string", description: "Event title" },
                start: { type: "string", description: "Start time (ISO 8601)" },
                end: { type: "string", description: "End time (ISO 8601)" },
                attendees: { type: "array", items: { type: "string" }, description: "Attendee emails" },
            },
            required: ["calendarId", "summary", "start", "end"],
        },
    },
    {
        name: "google_calendar_list_events",
        description: "List Google Calendar events",
        inputSchema: {
            type: "object" as const,
            properties: {
                calendarId: { type: "string", description: "Calendar ID" },
                timeMin: { type: "string", description: "Start of time range (ISO 8601)" },
                timeMax: { type: "string", description: "End of time range (ISO 8601)" },
            },
            required: ["calendarId", "timeMin", "timeMax"],
        },
    },
    // Stripe
    {
        name: "stripe_list_customers",
        description: "List Stripe customers, optionally filtered by email",
        inputSchema: {
            type: "object" as const,
            properties: {
                email: { type: "string", description: "Filter by customer email" },
            },
        },
    },
    {
        name: "stripe_create_payment_link",
        description: "Create a Stripe payment link",
        inputSchema: {
            type: "object" as const,
            properties: {
                priceId: { type: "string", description: "Stripe Price ID" },
                quantity: { type: "number", description: "Quantity (default 1)" },
            },
            required: ["priceId"],
        },
    },
    // SendGrid
    {
        name: "sendgrid_send_email",
        description: "Send an email via SendGrid",
        inputSchema: {
            type: "object" as const,
            properties: {
                to: { type: "string", description: "Recipient email" },
                subject: { type: "string", description: "Email subject" },
                html: { type: "string", description: "Email body (HTML)" },
                from: { type: "string", description: "Sender email" },
            },
            required: ["to", "subject", "html", "from"],
        },
    },
    // Amplitude
    {
        name: "amplitude_query_events",
        description: "Query Amplitude event segmentation",
        inputSchema: {
            type: "object" as const,
            properties: {
                eventType: { type: "string", description: "Event type to query" },
                startDate: { type: "string", description: "Start date (YYYYMMDD)" },
                endDate: { type: "string", description: "End date (YYYYMMDD)" },
            },
            required: ["eventType", "startDate", "endDate"],
        },
    },
];

// ─── Tool handlers ───────────────────────────────────────────────────────────

type ToolArgs = Record<string, unknown>;

async function handleSlackPostMessage(args: ToolArgs) {
    const token = await getToken("slack");
    const res = await fetch("https://slack.com/api/chat.postMessage", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ channel: args.channel, text: args.text }),
    });
    return jsonContent(await res.json());
}

async function handleSlackSendDm(args: ToolArgs) {
    const token = await getToken("slack");
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

    // Lookup user by email
    const lookupRes = await fetch(
        `https://slack.com/api/users.lookupByEmail?email=${encodeURIComponent(args.email as string)}`,
        { headers },
    );
    const lookupData = (await lookupRes.json()) as { ok: boolean; user?: { id: string }; error?: string };
    if (!lookupData.ok) return errorContent(`User lookup failed: ${lookupData.error}`);

    // Open DM channel
    const imRes = await fetch("https://slack.com/api/conversations.open", {
        method: "POST",
        headers,
        body: JSON.stringify({ users: lookupData.user!.id }),
    });
    const imData = (await imRes.json()) as { ok: boolean; channel?: { id: string }; error?: string };
    if (!imData.ok) return errorContent(`Failed to open DM: ${imData.error}`);

    // Send message
    const msgRes = await fetch("https://slack.com/api/chat.postMessage", {
        method: "POST",
        headers,
        body: JSON.stringify({ channel: imData.channel!.id, text: args.text }),
    });
    return jsonContent(await msgRes.json());
}

async function handleSlackListChannels() {
    const token = await getToken("slack");
    const res = await fetch("https://slack.com/api/conversations.list", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return jsonContent(await res.json());
}

async function handleGithubCreateIssue(args: ToolArgs) {
    const token = await getToken("github");
    const body: Record<string, unknown> = { title: args.title, body: args.body };
    if (args.labels) body.labels = args.labels;
    const res = await fetch(
        `https://api.github.com/repos/${args.owner}/${args.repo}/issues`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
            body: JSON.stringify(body),
        },
    );
    return jsonContent(await res.json());
}

async function handleGithubListIssues(args: ToolArgs) {
    const token = await getToken("github");
    const params = new URLSearchParams();
    if (args.state) params.set("state", args.state as string);
    if (args.labels) params.set("labels", args.labels as string);
    const res = await fetch(
        `https://api.github.com/repos/${args.owner}/${args.repo}/issues?${params}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
        },
    );
    return jsonContent(await res.json());
}

async function handleGithubCreatePr(args: ToolArgs) {
    const token = await getToken("github");
    const body: Record<string, unknown> = {
        title: args.title,
        head: args.head,
        base: args.base,
    };
    if (args.body) body.body = args.body;
    const res = await fetch(
        `https://api.github.com/repos/${args.owner}/${args.repo}/pulls`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
            body: JSON.stringify(body),
        },
    );
    return jsonContent(await res.json());
}

async function handleGmailSend(args: ToolArgs) {
    const token = await getToken("gmail");
    const rawMessage = [
        `To: ${args.to}`,
        `Subject: ${args.subject}`,
        `Content-Type: text/plain; charset="UTF-8"`,
        "",
        args.body,
    ].join("\r\n");
    const encoded = Buffer.from(rawMessage)
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
    const res = await fetch(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({ raw: encoded }),
        },
    );
    return jsonContent(await res.json());
}

async function handleGmailList(args: ToolArgs) {
    const token = await getToken("gmail");
    const params = new URLSearchParams();
    if (args.query) params.set("q", args.query as string);
    if (args.maxResults) params.set("maxResults", String(args.maxResults));
    const res = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages?${params}`,
        { headers: { Authorization: `Bearer ${token}` } },
    );
    return jsonContent(await res.json());
}

async function handleHubspotCreateContact(args: ToolArgs) {
    const token = await getToken("hubspot");
    const properties: Record<string, unknown> = { email: args.email };
    if (args.firstName) properties.firstname = args.firstName;
    if (args.lastName) properties.lastname = args.lastName;
    const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ properties }),
    });
    return jsonContent(await res.json());
}

async function handleHubspotSearchContacts(args: ToolArgs) {
    const token = await getToken("hubspot");
    const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts/search", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
            query: args.query,
            limit: 10,
            properties: ["email", "firstname", "lastname"],
        }),
    });
    return jsonContent(await res.json());
}

async function handleHubspotCreateDeal(args: ToolArgs) {
    const token = await getToken("hubspot");
    const properties: Record<string, unknown> = {
        dealname: args.dealName,
        dealstage: args.stage,
    };
    if (args.amount !== undefined) properties.amount = String(args.amount);
    const res = await fetch("https://api.hubapi.com/crm/v3/objects/deals", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ properties }),
    });
    return jsonContent(await res.json());
}

async function handleNotionCreatePage(args: ToolArgs) {
    const token = await getToken("notion");
    const body: Record<string, unknown> = {
        parent: { page_id: args.parentId },
        properties: {
            title: {
                title: [{ text: { content: args.title } }],
            },
        },
    };
    if (args.content) {
        body.children = [
            {
                object: "block",
                type: "paragraph",
                paragraph: {
                    rich_text: [{ type: "text", text: { content: args.content } }],
                },
            },
        ];
    }
    const res = await fetch("https://api.notion.com/v1/pages", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "Notion-Version": "2022-06-28",
        },
        body: JSON.stringify(body),
    });
    return jsonContent(await res.json());
}

async function handleNotionQueryDatabase(args: ToolArgs) {
    const token = await getToken("notion");
    const body: Record<string, unknown> = {};
    if (args.filter) body.filter = args.filter;
    const res = await fetch(
        `https://api.notion.com/v1/databases/${args.databaseId}/query`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                "Notion-Version": "2022-06-28",
            },
            body: JSON.stringify(body),
        },
    );
    return jsonContent(await res.json());
}

async function handleLinearCreateIssue(args: ToolArgs) {
    const token = await getToken("linear");
    const query = `mutation CreateIssue($teamId: String!, $title: String!, $description: String, $priority: Int) {
        issueCreate(input: { teamId: $teamId, title: $title, description: $description, priority: $priority }) {
            success
            issue { id title url }
        }
    }`;
    const res = await fetch("https://api.linear.app/graphql", {
        method: "POST",
        headers: {
            Authorization: token,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            query,
            variables: {
                teamId: args.teamId,
                title: args.title,
                description: args.description ?? null,
                priority: args.priority ?? null,
            },
        }),
    });
    return jsonContent(await res.json());
}

async function handleGoogleCalendarCreateEvent(args: ToolArgs) {
    const token = await getToken("google_calendar");
    const body: Record<string, unknown> = {
        summary: args.summary,
        start: { dateTime: args.start },
        end: { dateTime: args.end },
    };
    if (args.attendees) {
        body.attendees = (args.attendees as string[]).map((email) => ({ email }));
    }
    const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(args.calendarId as string)}/events`,
        {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify(body),
        },
    );
    return jsonContent(await res.json());
}

async function handleGoogleCalendarListEvents(args: ToolArgs) {
    const token = await getToken("google_calendar");
    const params = new URLSearchParams({
        timeMin: args.timeMin as string,
        timeMax: args.timeMax as string,
    });
    const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(args.calendarId as string)}/events?${params}`,
        { headers: { Authorization: `Bearer ${token}` } },
    );
    return jsonContent(await res.json());
}

async function handleStripeListCustomers(args: ToolArgs) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return errorContent("STRIPE_SECRET_KEY not set");
    const params = new URLSearchParams();
    if (args.email) params.set("email", args.email as string);
    const res = await fetch(`https://api.stripe.com/v1/customers?${params}`, {
        headers: { Authorization: `Basic ${Buffer.from(key + ":").toString("base64")}` },
    });
    return jsonContent(await res.json());
}

async function handleStripeCreatePaymentLink(args: ToolArgs) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return errorContent("STRIPE_SECRET_KEY not set");
    const params = new URLSearchParams();
    params.set("line_items[0][price]", args.priceId as string);
    params.set("line_items[0][quantity]", String(args.quantity ?? 1));
    const res = await fetch("https://api.stripe.com/v1/payment_links", {
        method: "POST",
        headers: { Authorization: `Basic ${Buffer.from(key + ":").toString("base64")}` },
        body: params,
    });
    return jsonContent(await res.json());
}

async function handleSendgridSendEmail(args: ToolArgs) {
    const key = process.env.SENDGRID_API_KEY;
    if (!key) return errorContent("SENDGRID_API_KEY not set");
    const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
            personalizations: [{ to: [{ email: args.to }] }],
            from: { email: args.from },
            subject: args.subject,
            content: [{ type: "text/html", value: args.html }],
        }),
    });
    if (res.status === 202) return jsonContent({ success: true });
    return jsonContent(await res.json().catch(() => ({ status: res.status })));
}

async function handleAmplitudeQueryEvents(args: ToolArgs) {
    const apiKey = process.env.AMPLITUDE_API_KEY;
    const secretKey = process.env.AMPLITUDE_SECRET_KEY;
    if (!apiKey || !secretKey) return errorContent("AMPLITUDE_API_KEY or AMPLITUDE_SECRET_KEY not set");
    const params = new URLSearchParams({
        e: JSON.stringify({ event_type: args.eventType }),
        start: args.startDate as string,
        end: args.endDate as string,
    });
    const res = await fetch(`https://amplitude.com/api/2/events/segmentation?${params}`, {
        headers: {
            Authorization: `Basic ${Buffer.from(apiKey + ":" + secretKey).toString("base64")}`,
        },
    });
    return jsonContent(await res.json());
}

// ─── Handler map ─────────────────────────────────────────────────────────────

const HANDLER_MAP: Record<string, (args: ToolArgs) => Promise<ReturnType<typeof jsonContent | typeof errorContent>>> = {
    slack_post_message: handleSlackPostMessage,
    slack_send_dm: handleSlackSendDm,
    slack_list_channels: handleSlackListChannels,
    github_create_issue: handleGithubCreateIssue,
    github_list_issues: handleGithubListIssues,
    github_create_pr: handleGithubCreatePr,
    gmail_send: handleGmailSend,
    gmail_list: handleGmailList,
    hubspot_create_contact: handleHubspotCreateContact,
    hubspot_search_contacts: handleHubspotSearchContacts,
    hubspot_create_deal: handleHubspotCreateDeal,
    notion_create_page: handleNotionCreatePage,
    notion_query_database: handleNotionQueryDatabase,
    linear_create_issue: handleLinearCreateIssue,
    google_calendar_create_event: handleGoogleCalendarCreateEvent,
    google_calendar_list_events: handleGoogleCalendarListEvents,
    stripe_list_customers: handleStripeListCustomers,
    stripe_create_payment_link: handleStripeCreatePaymentLink,
    sendgrid_send_email: handleSendgridSendEmail,
    amplitude_query_events: handleAmplitudeQueryEvents,
};

// ─── MCP Server ──────────────────────────────────────────────────────────────

const server = new Server(
    { name: "wat-integrations", version: "1.0.0" },
    { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS,
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const handler = HANDLER_MAP[name];
    if (!handler) {
        return errorContent(`Unknown tool: ${name}`);
    }
    try {
        return await handler(args ?? {});
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return errorContent(msg);
    }
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[MCP] wat-integrations server running");
