---
name: composio-activecampaign
description: "Manage ActiveCampaign contacts, automations, and campaigns"
category: integrations/marketing
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# ActiveCampaign

Interact with ActiveCampaign for CRM, email marketing, and automation.

## Usage

Connect your ActiveCampaign account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with ActiveCampaign directly from the agent.

## Features

- Contact and list management
- Automation workflow creation
- Email campaign management
- Deal and pipeline tracking
- Tag and segment management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active ActiveCampaign connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
