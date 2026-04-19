---
name: composio-klaviyo
description: "Manage Klaviyo email flows, segments, and campaigns"
category: integrations/marketing
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Klaviyo

Interact with Klaviyo for email marketing, flow automation, and customer segmentation.

## Usage

Connect your Klaviyo account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Klaviyo directly from the agent.

## Features

- Create and manage email flows
- Segment and list management
- Campaign creation and scheduling
- Event tracking and metrics
- Template and content management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Klaviyo connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
