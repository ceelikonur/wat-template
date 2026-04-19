---
name: composio-google-calendar
description: "Manage Google Calendar events, schedules, and invites"
category: integrations/calendar
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Google Calendar

Create and manage Google Calendar events, schedules, and meeting invitations.

## Usage

Connect your Google Calendar account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Google Calendar directly from the agent.

## Features

- Create, update, and delete events
- Check availability and free/busy times
- Manage attendees and send invites
- Recurring event management
- Calendar sharing and permissions

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Google Calendar connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
