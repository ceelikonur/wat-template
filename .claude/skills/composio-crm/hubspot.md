---
name: hubspot
description: "HubSpot CRM integration via Composio"
category: composio-crm
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# HubSpot Integration

Connect to HubSpot via Composio to manage contacts, companies, deals, tickets, and marketing engagement data.

## Usage

Specify the operation (search, create, update, delete) and the HubSpot object type. Provide property filters or natural language queries for search operations.

## Features

- Contact and company search, creation, and property updates
- Deal pipeline management with stage progression tracking
- Ticket creation and lifecycle management
- Engagement tracking (emails, calls, meetings, notes)
- List management and contact segmentation
- Custom property and association support
- Workflow enrollment triggers

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
