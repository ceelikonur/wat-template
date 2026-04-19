---
name: google-analytics
description: "Google Analytics integration via Composio"
category: composio-analytics
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Google Analytics Integration

Connect to Google Analytics via Composio to retrieve traffic data, audience insights, conversion metrics, and custom reports.

## Usage

Specify the GA property ID and the report type (real-time, audience, acquisition, behavior, conversions). Provide date ranges and optional dimensions/filters for custom queries.

## Features

- Real-time active user and event monitoring
- Audience demographics and technology breakdown
- Acquisition channel and campaign performance reports
- Behavior flow and page-level engagement metrics
- Conversion and goal completion tracking
- Custom report builder with dimension and metric selection
- Data export as structured JSON or CSV

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
