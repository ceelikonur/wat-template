---
name: posthog
description: "Access PostHog events, funnels, and feature flags"
category: integrations/analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# PostHog

Interact with PostHog for product analytics, feature flags, and event tracking.

## Usage

Connect your PostHog account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with PostHog directly from the agent.

## Features

- Query events and user actions
- Funnel and retention analysis
- Feature flag management
- Cohort creation and management
- Dashboard and insight access

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

1. Connect your account at `/dashboard/integrations`
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table
