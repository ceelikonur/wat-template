---
name: salesforce
description: "Salesforce CRM integration via Composio"
category: composio-crm
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Salesforce Integration

Connect to Salesforce via Composio to manage leads, contacts, opportunities, accounts, and custom objects through SOQL queries and REST API operations.

## Usage

Specify the operation (query, create, update, delete) and the Salesforce object type. For queries, provide SOQL or describe filters in natural language.

## Features

- SOQL query execution across all standard and custom objects
- Lead and contact creation, update, and deduplication
- Opportunity pipeline management and stage updates
- Account hierarchy navigation and relationship mapping
- Custom object and field support
- Bulk data operations (up to 200 records per batch)
- Report and dashboard data retrieval

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
