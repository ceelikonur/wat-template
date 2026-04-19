---
name: connect
description: Connect Claude to any app via the WAT integrations system. Send emails, create issues, post messages, update databases - take real actions across Gmail, Slack, GitHub, Notion, HubSpot, Linear, and more.
---

# Connect

Connect Claude to your apps using WAT's built-in OAuth integration system. Stop generating text about what you could do — actually do it.

## When to Use This Skill
Use when you need Claude to:
- **Send that email** instead of drafting it
- **Create that issue** instead of describing it
- **Post that message** instead of suggesting it
- **Update that CRM** instead of explaining how

## Supported Apps
- **Email:** Gmail, SendGrid
- **Chat:** Slack
- **Dev:** GitHub, Linear
- **Docs:** Notion
- **Calendar:** Google Calendar
- **CRM:** HubSpot, Salesforce
- **Analytics:** Google Analytics, Amplitude

## Setup

### 1. Connect your accounts
Go to `/dashboard/integrations` and click **Connect** next to the apps you want to use.

### 2. OAuth flow
You'll be redirected to each provider to authorize access. Tokens are stored AES-256-GCM encrypted in the `user_integrations` table — never in plaintext.

### 3. API-key providers
For SendGrid and Amplitude, set keys in `.env.local`:
```bash
SENDGRID_API_KEY=your-key
AMPLITUDE_API_KEY=your-key
AMPLITUDE_SECRET_KEY=your-secret
```

## Examples
```
Email sarah@acme.com - Subject: "Shipped!" Body: "v2.0 is live"
Create issue in my-org/repo: "Mobile timeout bug" with label:bug
Post to #engineering: "Deploy complete - v2.4.0 live"
Find GitHub issues labeled "bug" from this week, summarize, post to #bugs on Slack
```

## How It Works
1. You ask Claude to take an action
2. Claude calls the appropriate tool on the `wat-integrations` MCP server
3. The MCP server reads your encrypted OAuth token from `user_integrations`
4. The action executes directly via each provider's REST API

## Troubleshooting
- **"No integration found"** → Go to `/dashboard/integrations` and connect the provider
- **Action failed** → Check that you authorized the correct scopes during OAuth
- **Token expired** → Disconnect and reconnect the provider to refresh
