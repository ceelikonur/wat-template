---
name: pipedrive
description: "Pipedrive CRM integration via Composio"
category: composio-crm
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Pipedrive Integration

Connect to Pipedrive via Composio to manage deals, persons, organizations, activities, and sales pipeline data.

## Usage

Specify the operation (search, create, update, delete) and the Pipedrive entity type. Provide filters or pipeline/stage identifiers for targeted queries.

## Features

- Deal management with pipeline and stage filtering
- Person and organization search, creation, and linking
- Activity scheduling, tracking, and completion
- Pipeline and stage configuration queries
- Product and deal-product association management
- Custom field support across all entity types
- Sales reporting and deal velocity metrics

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
