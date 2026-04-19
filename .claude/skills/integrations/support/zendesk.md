---
name: composio-zendesk
description: "Manage Zendesk tickets, users, and help center"
category: integrations/support
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Zendesk

Interact with Zendesk for ticket management, customer support, and help center content.

## Usage

Connect your Zendesk account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Zendesk directly from the agent.

## Features

- Create and update support tickets
- User and organization management
- Help center article management
- Macro and automation triggers
- SLA tracking and reporting

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Zendesk connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
