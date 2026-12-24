CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS devices (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 pairing_code_hash TEXT UNIQUE,
 pairing_expires_at TIMESTAMPTZ,
 dashboard_token_hash TEXT NOT NULL,
 device_token_hash TEXT,
 paired_at TIMESTAMPTZ,
 last_seen_at TIMESTAMPTZ,
 battery_percent SMALLINT CHECK (battery_percent BETWEEN 0 AND 100),
 wifi_connected BOOLEAN,
 charging BOOLEAN,
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS devices_pair_expiry_idx ON devices(pairing_expires_at);
