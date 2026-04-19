---
name: mixpanel
description: "Query Mixpanel events, funnels, and user profiles"
category: integrations/analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Mixpanel

Access Mixpanel for event analytics, funnel analysis, and user behavior tracking.

## Usage

Connect your Mixpanel account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Mixpanel directly from the agent.

## Features

- Query event data and trends
- Funnel and retention reports
- User profile and cohort management
- Custom report generation
- Data export and segmentation

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

1. Connect your account at `/dashboard/integrations`
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table
