---
name: composio-calendly
description: "Manage Calendly scheduling links and events"
category: integrations/calendar
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Calendly

Interact with Calendly for scheduling management and event tracking.

## Usage

Connect your Calendly account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Calendly directly from the agent.

## Features

- List and manage event types
- View scheduled and upcoming events
- Invitee and booking management
- Webhook subscription for new bookings
- Availability and scheduling rules

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Calendly connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
