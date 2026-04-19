---
name: composio-woocommerce
description: "Manage WooCommerce products, orders, and store settings"
category: integrations/ecommerce
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# WooCommerce

Interact with WooCommerce for store management and e-commerce operations.

## Usage

Connect your WooCommerce account via the `user_integrations` table with encrypted OAuth tokens. Once linked, use this skill to interact with WooCommerce directly from the agent.

## Features

- Product and category management
- Order processing and status updates
- Customer management
- Coupon and discount creation
- Shipping and tax configuration

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

## Setup

Requires `WAT_API_KEY` configuration and an active WooCommerce connection in the `user_integrations` table. OAuth tokens are encrypted via `src/lib/encryption.ts`.
