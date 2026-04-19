---
name: composio-shopify
description: "Manage Shopify store products, orders, and customers"
category: integrations/ecommerce
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Shopify

Full Shopify integration for store management, orders, and product catalog.

## Usage

Connect your Shopify account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with Shopify directly from the agent.

## Features

- Product and variant management
- Order processing and fulfillment
- Customer data and segmentation
- Inventory tracking and updates
- Discount and promotion management

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active Shopify connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
