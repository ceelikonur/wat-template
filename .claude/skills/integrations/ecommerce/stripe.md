---
name: composio-stripe
description: "Manage Stripe payments, subscriptions, and customers"
category: integrations/ecommerce
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Stripe

Interact with Stripe for payment processing, subscription management, and financial operations.

## Usage

Connect your Stripe account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Stripe directly from the agent.

## Features

- Create and manage payment intents
- Subscription and plan management
- Customer and payment method management
- Invoice creation and tracking
- Refund and dispute handling

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Stripe connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
