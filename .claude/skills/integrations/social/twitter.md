---
name: composio-twitter
description: "Manage Twitter/X posts, engagement, and analytics"
category: integrations/social
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Twitter/X

Post, search, and analyze Twitter/X content and engagement.

## Usage

Connect your Twitter/X account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Twitter/X directly from the agent.

## Features

- Post tweets and threads
- Search tweets and users
- Engagement metrics and analytics
- Direct message management
- List and bookmark management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Twitter/X connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
