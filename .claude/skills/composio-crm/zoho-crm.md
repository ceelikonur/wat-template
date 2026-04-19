---
name: zoho-crm
description: "Zoho CRM integration via Composio"
category: composio-crm
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Zoho CRM Integration

Connect to Zoho CRM via Composio to manage leads, contacts, accounts, deals, and custom modules with COQL queries and API operations.

## Usage

Specify the operation (search, create, update, delete) and the Zoho CRM module. For queries, provide COQL or describe filters in natural language.

## Features

- COQL query execution across standard and custom modules
- Lead and contact lifecycle management with conversion tracking
- Deal stage management and revenue forecasting
- Account and territory hierarchy navigation
- Blueprint and workflow trigger support
- Bulk record operations
- Custom module and field support

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
