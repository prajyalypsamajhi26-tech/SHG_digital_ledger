-- ════════════════════════════════════════════════════════════════
-- SHG Digital Ledger — Supabase PostgreSQL Schema
-- Run this in Supabase → SQL Editor to create the required table.
-- ════════════════════════════════════════════════════════════════

-- transactions table (append-only ledger)
-- No UPDATE or DELETE is ever issued from the app.
-- RLS policies enforce read access for anon, write for authenticated.

CREATE TABLE IF NOT EXISTS public.transactions (
  id            TEXT PRIMARY KEY,                        -- e.g. txn_a3f9b2
  date          DATE        NOT NULL,
  member_id     TEXT        NOT NULL,                   -- e.g. mem_001
  type          TEXT        NOT NULL,                   -- SAVINGS_DEPOSIT | LOAN_DISBURSAL | …
  amount        NUMERIC(12,2) NOT NULL,
  status        TEXT        NOT NULL DEFAULT 'PAID',    -- PAID | PENDING_APPROVAL | APPROVED | REVERSAL | OFFLINE_QUEUED
  note          TEXT,
  ref_id        TEXT,                                   -- linked loan_id or original txn_id for reversals
  hash          TEXT,                                   -- SHA-256 of this record + prev_hash
  prev_hash     TEXT,                                   -- SHA-256 of previous record
  receipt_hash  TEXT,                                   -- SHA-256 of attached receipt image (optional)
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for per-member passbook queries
CREATE INDEX IF NOT EXISTS idx_txn_member ON public.transactions (member_id, date);

-- Index for date-range reporting
CREATE INDEX IF NOT EXISTS idx_txn_date ON public.transactions (date);

-- ── Row-Level Security ───────────────────────────────────────────
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous reads (passbook transparency)
CREATE POLICY "Allow anon read" ON public.transactions
  FOR SELECT USING (true);

-- Allow anon inserts (the app uses anon key; tighten to service_role in production)
CREATE POLICY "Allow anon insert" ON public.transactions
  FOR INSERT WITH CHECK (true);

-- DENY all updates and deletes — ledger is append-only
-- (No UPDATE or DELETE policies are created intentionally)

-- ── members table (optional — app uses seeded JS data by default) ──
CREATE TABLE IF NOT EXISTS public.members (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  name_kn         TEXT,                 -- Kannada transliteration
  phone           TEXT,
  joined_date     DATE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon read members" ON public.members FOR SELECT USING (true);
CREATE POLICY "Allow anon insert members" ON public.members FOR INSERT WITH CHECK (true);

-- ── Seed members (optional) ───────────────────────────────────────
INSERT INTO public.members (id, name, name_kn, joined_date) VALUES
  ('mem_001', 'Savitha Reddy',   'ಸವಿತಾ ರೆಡ್ಡಿ',   '2025-07-01'),
  ('mem_002', 'Lakshmi Devi',    'ಲಕ್ಷ್ಮೀ ದೇವಿ',    '2025-07-01'),
  ('mem_003', 'Annapurna Naik',  'ಅನ್ನಪೂರ್ಣ ನಾಯ್ಕ',  '2025-07-01'),
  ('mem_004', 'Pushpa Kumari',   'ಪುಷ್ಪ ಕುಮಾರಿ',   '2025-07-01'),
  ('mem_005', 'Meenakshi Rao',   'ಮೀನಾಕ್ಷಿ ರಾವ್',   '2025-07-01'),
  ('mem_006', 'Sumithra Hegde',  'ಸುಮಿತ್ರ ಹೆಗ್ಡೆ',  '2025-07-01')
ON CONFLICT (id) DO NOTHING;
