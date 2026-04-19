---
name: close-crm
description: "Close CRM integration via Composio"
category: composio-crm
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Close CRM Integration

Connect to Close CRM via Composio to manage leads, contacts, opportunities, activities, and sales communication sequences.

## Usage

Specify the operation (search, create, update, delete) and the Close entity type. Provide smart view filters or query parameters for targeted searches.

## Features

- Lead and contact search, creation, and management
- Opportunity tracking with pipeline and confidence scoring
- Activity logging (calls, emails, SMS, meetings)
- Sequence enrollment and step management
- Smart view filtering and saved search queries
- Custom field and custom activity support
- Bulk lead import and export

## Setup
1. Go to `/dashboard/integrations` and connect your account
2. OAuth tokens are stored AES-256-GCM encrypted in the `user_integrations` table

## Token Cost

200 tokens per invocation. Requires Enterprise tier.
