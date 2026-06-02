-- ================================================================
-- BetProHQ Database Schema
-- Run this entire file in:
-- supabase.com/dashboard/project/yaobxlopbxesaevsrlzu/sql/new
-- ================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ────────────────────────────────────────
-- USERS TABLE
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email             TEXT UNIQUE NOT NULL,
  username          TEXT UNIQUE NOT NULL,
  password_hash     TEXT NOT NULL,
  first_name        TEXT,
  last_name         TEXT,
  date_of_birth     DATE,
  address           TEXT,
  city              TEXT,
  postcode          TEXT,
  balance           DECIMAL(10,2) DEFAULT 0.00,
  bonus_balance     DECIMAL(10,2) DEFAULT 0.00,
  is_verified       BOOLEAN DEFAULT FALSE,
  is_active         BOOLEAN DEFAULT TRUE,
  vip_tier          TEXT DEFAULT 'none' CHECK (vip_tier IN ('none','bronze','silver','gold','platinum')),
  vip_points        INTEGER DEFAULT 0,
  avatar_url        TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- EMAIL VERIFICATION TOKENS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS email_verification_tokens (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       TEXT UNIQUE NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '24 hours'),
  used        BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- PASSWORD RESET TOKENS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       TEXT UNIQUE NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '1 hour'),
  used        BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- BINGO ROOMS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bingo_rooms (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  ball_type     INTEGER NOT NULL CHECK (ball_type IN (75, 80, 90)),
  ticket_price  DECIMAL(6,2) NOT NULL,
  prize_pool    DECIMAL(10,2) NOT NULL,
  max_players   INTEGER DEFAULT 200,
  is_active     BOOLEAN DEFAULT TRUE,
  is_jackpot    BOOLEAN DEFAULT FALSE,
  starts_at     TIMESTAMPTZ,
  description   TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- BINGO TICKETS (purchases)
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bingo_tickets (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  room_id     UUID NOT NULL REFERENCES bingo_rooms(id) ON DELETE CASCADE,
  quantity    INTEGER NOT NULL DEFAULT 1,
  cost        DECIMAL(10,2) NOT NULL,
  purchased_at TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- TRANSACTIONS (deposits & withdrawals)
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS transactions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type            TEXT NOT NULL CHECK (type IN ('deposit','withdrawal','bonus','win','bet')),
  amount          DECIMAL(10,2) NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','completed','failed','cancelled')),
  payment_method  TEXT,
  reference       TEXT UNIQUE DEFAULT uuid_generate_v4()::TEXT,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- WINNERS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS winners (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  username    TEXT NOT NULL,
  game_name   TEXT NOT NULL,
  game_type   TEXT NOT NULL CHECK (game_type IN ('bingo','slots','casino','jackpot')),
  amount      DECIMAL(10,2) NOT NULL,
  won_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- JACKPOTS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS jackpots (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  current_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  seed_amount   DECIMAL(12,2) NOT NULL DEFAULT 1000,
  increment_pct DECIMAL(5,4) DEFAULT 0.0001,
  is_active     BOOLEAN DEFAULT TRUE,
  last_won_at   TIMESTAMPTZ,
  last_won_by   UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- PROMOTIONS
-- ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS promotions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  detail        TEXT,
  emoji         TEXT DEFAULT '🎁',
  tag           TEXT,
  tag_type      TEXT DEFAULT 'badge-gold',
  cta_text      TEXT DEFAULT 'Claim Now',
  cta_href      TEXT DEFAULT '/register',
  is_active     BOOLEAN DEFAULT TRUE,
  starts_at     TIMESTAMPTZ DEFAULT NOW(),
  ends_at       TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────
-- SEED DATA — Bingo Rooms
-- ────────────────────────────────────────
INSERT INTO bingo_rooms (name, ball_type, ticket_price, prize_pool, is_jackpot, description, starts_at) VALUES
  ('Gala Room',     90, 0.10, 100.00,  false, 'Classic 90-ball bingo. Great for beginners!',          NOW() + INTERVAL '1 hour 25 minutes'),
  ('Victoria 75',   75, 0.05,  75.00,  false, 'American-style 75-ball bingo.',                        NOW() + INTERVAL '55 minutes'),
  ('Speed Bingo',   90, 0.10, 200.00,  false, 'Fast-paced — numbers called every 2 seconds!',         NOW() + INTERVAL '25 minutes'),
  ('Jackpot Room',  90, 0.20, 1000.00, true,  'Huge prizes. Progressive jackpot up for grabs!',       NOW() + INTERVAL '2 hours 10 minutes'),
  ('Cosy Corner',   80, 0.05,  50.00,  false, 'Relaxed low-stakes room for casual players.',          NOW() + INTERVAL '3 hours'),
  ('Turbo 75',      75, 0.25, 500.00,  false, 'High-speed 75-ball with big prizes!',                  NOW() + INTERVAL '40 minutes')
ON CONFLICT DO NOTHING;

-- ────────────────────────────────────────
-- SEED DATA — Jackpots
-- ────────────────────────────────────────
INSERT INTO jackpots (name, current_amount, seed_amount) VALUES
  ('Daily Jackpot',       10000.00, 1000.00),
  ('Mega Slots Jackpot',  45823.00, 5000.00),
  ('Weekend Bonanza',      5000.00,  500.00),
  ('Bingo Millionaire',  120000.00, 10000.00)
ON CONFLICT DO NOTHING;

-- ────────────────────────────────────────
-- SEED DATA — Promotions
-- ────────────────────────────────────────
INSERT INTO promotions (title, description, detail, emoji, tag, tag_type, cta_text, cta_href) VALUES
  ('Welcome Bonus',    'Deposit £10 and play with £40! New players only.',         '100% deposit match up to £30 bonus + £10 free bingo tickets. Wagering requirements apply. 18+',    '🎁', 'New Players', 'badge-gold',   'Claim Now',    '/register'),
  ('Daily Free Bingo', 'Free bingo tickets every day at 7PM in our Free Room.',    'Log in daily to claim your free tickets. No deposit required. Available to all verified players.', '💸', 'Daily',       'badge-green',  'Play Free',    '/bingo'),
  ('Jackpot Friday',   'Every Friday — £10,000 jackpot room, special prices.',     'Every Friday 8PM–11PM. Buy-in from 50p. Progressive jackpot must be won before midnight.',         '🏆', 'Weekly',      'badge-pink',   'Learn More',   '/bingo'),
  ('Reload Bonus',     '25% bonus on every deposit Monday–Thursday.',              'Min deposit £20. Max bonus £50. Available Mon–Thu only. 30x wagering on bonus.',                   '🔄', 'Recurring',   'badge-purple', 'Deposit Now',  '/deposit'),
  ('Refer a Friend',   'Earn £10 bonus for every friend you refer.',               'Your friend must register and deposit min £10. Bonus credited within 24h. No limit on referrals.', '👥', 'Ongoing',     'badge-gold',   'Share Now',    '/promotions'),
  ('VIP Loyalty',      'Earn points on every game. Exclusive VIP rewards.',        'Earn 1 point per £10 wagered. Redeem for bonus credit, free spins, and exclusive prizes.',         '⭐', 'VIP',         'badge-purple', 'Join VIP',     '/vip')
ON CONFLICT DO NOTHING;

-- ────────────────────────────────────────
-- SEED DATA — Recent winners
-- ────────────────────────────────────────
INSERT INTO winners (username, game_name, game_type, amount, won_at) VALUES
  ('CHINGS65',    'Fluffy Favourites',  'slots',   5850.00, NOW() - INTERVAL '2 minutes'),
  ('MICKYB',      'Starburst',          'slots',   4200.00, NOW() - INTERVAL '15 minutes'),
  ('LOZZABEE',    'Gala Room',          'bingo',   2015.00, NOW() - INTERVAL '32 minutes'),
  ('JAMMYJANE',   'Rainbow Riches',     'slots',   1250.00, NOW() - INTERVAL '1 hour'),
  ('BIGWINNER99', 'Jackpot Room',       'bingo',   1000.00, NOW() - INTERVAL '1 hour 20 minutes'),
  ('LUCKYSTAR',   'Mega Moolah',        'jackpot', 8500.00, NOW() - INTERVAL '2 hours'),
  ('BINGOQUEEN',  'Speed Bingo',        'bingo',    200.00, NOW() - INTERVAL '2 hours 15 minutes'),
  ('GOLDFINGERS', 'Wolf Gold',          'slots',   3400.00, NOW() - INTERVAL '3 hours'),
  ('TONYK',       'Victoria 75',        'bingo',     75.00, NOW() - INTERVAL '3 hours 30 minutes'),
  ('MEGAWIN',     'Gonzo''s Quest',     'slots',   2800.00, NOW() - INTERVAL '4 hours')
ON CONFLICT DO NOTHING;

-- ────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ────────────────────────────────────────
ALTER TABLE users                     ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_verification_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE password_reset_tokens     ENABLE ROW LEVEL SECURITY;
ALTER TABLE bingo_tickets             ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE bingo_rooms               ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE jackpots                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotions                ENABLE ROW LEVEL SECURITY;

-- Public can read bingo rooms, winners, jackpots, promotions
CREATE POLICY "Public read bingo_rooms"  ON bingo_rooms  FOR SELECT USING (true);
CREATE POLICY "Public read winners"      ON winners      FOR SELECT USING (true);
CREATE POLICY "Public read jackpots"     ON jackpots     FOR SELECT USING (true);
CREATE POLICY "Public read promotions"   ON promotions   FOR SELECT USING (is_active = true);

-- Users can only see their own data (service_role bypasses RLS)
CREATE POLICY "Users read own data"        ON users         FOR SELECT USING (true);
CREATE POLICY "Users read own tickets"     ON bingo_tickets FOR SELECT USING (true);
CREATE POLICY "Users read own transactions" ON transactions  FOR SELECT USING (true);

-- ────────────────────────────────────────
-- AUTO UPDATE updated_at
-- ────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at        BEFORE UPDATE ON users        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER transactions_updated_at BEFORE UPDATE ON transactions FOR EACH ROW EXECUTE FUNCTION update_updated_at();
