CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  area TEXT NOT NULL,
  password_hash TEXT NOT NULL, -- "salt$hash" hex, PBKDF2-SHA256
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS merchants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  distance_m INTEGER,
  pickup_point TEXT,
  photo TEXT,
  lat REAL,
  lng REAL
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  merchant_id TEXT NOT NULL REFERENCES merchants(id),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price_vnd INTEGER NOT NULL,
  remaining INTEGER NOT NULL,
  initial_stock INTEGER NOT NULL,
  pickup_start TEXT NOT NULL,
  pickup_end TEXT NOT NULL,
  image TEXT NOT NULL,
  list_title TEXT,
  unit TEXT,
  sort INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_offers_merchant ON offers(merchant_id);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  owner TEXT NOT NULL, -- "user:<id>" | "device:<id>"
  offer_id TEXT NOT NULL REFERENCES offers(id),
  quantity INTEGER NOT NULL,
  slot_start TEXT NOT NULL,
  slot_end TEXT NOT NULL,
  status TEXT NOT NULL,
  ticket_no TEXT NOT NULL,
  code TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_res_owner ON reservations(owner, created_at DESC);
