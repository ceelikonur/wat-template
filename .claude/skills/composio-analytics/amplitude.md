---
name: amplitude
description: "Amplitude product analytics integration via Composio"
category: composio-analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Amplitude Integration

Connect to Amplitude via Composio to query user behavior analytics, event segmentation, funnel conversion, and cohort retention data.

## Usage

Specify the Amplitude project and analysis type (event segmentation, funnel analysis, retention, user composition). Provide date ranges and optional group-by properties.

## Features

- Event segmentation with property and cohort filters
- Funnel conversion analysis with holding period configuration
- Retention analysis (N-day, unbounded, bracket)
- User composition and lifecycle stage tracking
- Revenue and LTV analysis
- Chart and dashboard data retrieval
- Data export as structured JSON

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
