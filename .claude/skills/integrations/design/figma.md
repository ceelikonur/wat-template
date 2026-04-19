---
name: composio-figma
description: "Access Figma files, components, and design tokens"
category: integrations/design
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Figma

Read and interact with Figma files, components, and design system data.

## Usage

Connect your Figma account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Figma directly from the agent.

## Features

- Access file and frame data
- Component and style extraction
- Design token export
- Comment and annotation management
- Version history tracking

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Figma connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
