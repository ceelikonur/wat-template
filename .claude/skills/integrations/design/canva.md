---
name: composio-canva
description: "Create and manage Canva designs and templates"
category: integrations/design
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Canva

Interact with Canva for design creation, template management, and asset library.

## Usage

Connect your Canva account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Canva directly from the agent.

## Features

- Create designs from templates
- Brand kit and asset management
- Export designs in various formats
- Folder and team organization
- Design collaboration and sharing

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Canva connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
