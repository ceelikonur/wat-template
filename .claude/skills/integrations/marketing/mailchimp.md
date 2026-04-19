---
name: composio-mailchimp
description: "Manage Mailchimp campaigns, audiences, and automation"
category: integrations/marketing
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Mailchimp

Full Mailchimp integration for email campaigns, audience management, and automation.

## Usage

Connect your Mailchimp account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Mailchimp directly from the agent.

## Features

- Create and send email campaigns
- Audience and segment management
- Automation workflow creation
- Template design and management
- Campaign analytics and reporting

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Mailchimp connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
