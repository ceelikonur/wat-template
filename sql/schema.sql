-- WAT Framework Template — Database Schema
-- Run this in your Supabase SQL editor to initialize the database.

-- ─── Enable UUID extension ─────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Users ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email             TEXT UNIQUE NOT NULL,
    name              TEXT,
    avatar_url        TEXT,
    subscription_tier TEXT NOT NULL DEFAULT 'Free' CHECK (subscription_tier IN ('Free', 'Pro', 'Enterprise')),
    token_balance     INTEGER NOT NULL DEFAULT 5000,
    stripe_customer_id TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── User Integrations (OAuth tokens, API keys) ─────────────────────────
CREATE TABLE IF NOT EXISTS user_integrations (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id          UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider         TEXT NOT NULL,         -- e.g. 'openai', 'github', 'linkedin'
    encrypted_token  TEXT,                  -- AES-256-GCM encrypted access token
    refresh_token    TEXT,                  -- Encrypted refresh token (if OAuth)
    scopes           TEXT,                  -- Space-separated OAuth scopes
    expires_at       TIMESTAMPTZ,
    metadata         JSONB DEFAULT '{}',
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (user_id, provider)
);

-- ─── API Keys (for webhook trigger auth) ────────────────────────────────
CREATE TABLE IF NOT EXISTS user_api_keys (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    key_hash      TEXT NOT NULL UNIQUE,     -- SHA-256 of the raw key
    label         TEXT,
    last_used_at  TIMESTAMPTZ,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── RLS Policies ───────────────────────────────────────────────────────
ALTER TABLE users             ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_api_keys     ENABLE ROW LEVEL SECURITY;

-- Users can read/update their own row
CREATE POLICY "users_self" ON users
    FOR ALL USING (auth.uid() = id);

-- Integrations belong to their owner
CREATE POLICY "integrations_self" ON user_integrations
    FOR ALL USING (auth.uid() = user_id);

-- API keys belong to their owner
CREATE POLICY "api_keys_self" ON user_api_keys
    FOR ALL USING (auth.uid() = user_id);
