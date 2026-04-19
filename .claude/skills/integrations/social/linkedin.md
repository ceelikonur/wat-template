---
name: composio-linkedin
description: "Manage LinkedIn posts, connections, and company pages"
category: integrations/social
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# LinkedIn

Interact with LinkedIn for content posting, networking, and company management.

## Usage

Connect your LinkedIn account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with LinkedIn directly from the agent.

## Features

- Create and manage posts and articles
- Connection and invitation management
- Company page administration
- Engagement and analytics tracking
- Job posting and applicant management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active LinkedIn connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
