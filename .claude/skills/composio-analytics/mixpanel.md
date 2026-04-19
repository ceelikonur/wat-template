---
name: mixpanel
description: "Mixpanel product analytics integration via Composio"
category: composio-analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Mixpanel Integration

Connect to Mixpanel via Composio to query event analytics, funnel conversions, retention cohorts, and user segmentation data.

## Usage

Specify the Mixpanel project and query type (events, funnels, retention, segmentation). Provide date ranges and optional filters or breakdowns.

## Features

- Event trend queries with property breakdowns
- Funnel analysis with step-by-step conversion rates
- Retention cohort analysis by time period
- User segmentation by behavioral and demographic properties
- JQL (JSON Query Language) support for advanced queries
- Data export as structured JSON

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
