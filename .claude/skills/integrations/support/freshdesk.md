---
name: composio-freshdesk
description: "Manage Freshdesk tickets, contacts, and automations"
category: integrations/support
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Freshdesk

Interact with Freshdesk for ticket management and customer support workflows.

## Usage

Connect your Freshdesk account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Freshdesk directly from the agent.

## Features

- Create and manage support tickets
- Contact and company management
- Canned response and automation rules
- SLA policy and escalation management
- Knowledge base article management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Freshdesk connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
