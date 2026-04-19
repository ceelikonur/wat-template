---
name: composio-youtube
description: "Manage YouTube videos, channels, and analytics"
category: integrations/social
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# YouTube

Interact with YouTube for video management, channel operations, and analytics.

## Usage

Connect your YouTube account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with YouTube directly from the agent.

## Features

- Upload and manage videos
- Channel configuration and branding
- Playlist creation and management
- Comment moderation
- Video and channel analytics

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active YouTube connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
