---
name: composio-google-ads
description: "Manage Google Ads campaigns, keywords, and budgets"
category: integrations/marketing
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Google Ads

Interact with Google Ads for campaign management, bidding, and performance tracking.

## Usage

Connect your Google Ads account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Google Ads directly from the agent.

## Features

- Campaign creation and management
- Keyword and ad group management
- Budget and bidding strategy configuration
- Performance metrics and reporting
- Audience targeting and remarketing

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Google Ads connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
