---
name: amplitude
description: "Access Amplitude analytics, charts, and cohorts"
category: integrations/analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Amplitude

Interact with Amplitude for product analytics, user behavior, and experimentation.

## Usage

Connect your Amplitude account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Amplitude directly from the agent.

## Features

- Query event and user data
- Chart and dashboard access
- Cohort creation and analysis
- Experiment and feature flag management
- Taxonomy and event schema management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

1. Connect your account at `/dashboard/integrations`
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table
