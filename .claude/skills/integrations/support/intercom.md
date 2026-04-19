---
name: composio-intercom
description: "Manage Intercom conversations, contacts, and articles"
category: integrations/support
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Intercom

Interact with Intercom for customer messaging, support, and knowledge management.

## Usage

Connect your Intercom account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Intercom directly from the agent.

## Features

- Manage conversations and replies
- Contact and company management
- Help center article management
- Tag and segment management
- Custom bot and workflow triggers

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Intercom connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
