---
name: composio-miro
description: "Manage Miro boards, widgets, and collaboration"
category: integrations/design
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Miro

Interact with Miro for whiteboard collaboration, diagramming, and visual planning.

## Usage

Connect your Miro account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Miro directly from the agent.

## Features

- Create and manage boards
- Add shapes, sticky notes, and connectors
- Frame and widget management
- Board sharing and permissions
- Template instantiation

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Miro connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
