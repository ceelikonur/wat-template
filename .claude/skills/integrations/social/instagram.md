---
name: composio-instagram
description: "Manage Instagram posts, stories, and engagement"
category: integrations/social
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Instagram

Post and manage Instagram content, stories, and audience engagement.

## Usage

Connect your Instagram account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Instagram directly from the agent.

## Features

- Create and schedule posts
- Story and reel management
- Comment and DM handling
- Hashtag and audience analytics
- Business account insights

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Instagram connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
