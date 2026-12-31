CREATE TABLE IF NOT EXISTS saves (
  id TEXT PRIMARY KEY, note TEXT DEFAULT '', world_id TEXT, custom_world_id TEXT,
  char_name TEXT, gender TEXT, background TEXT DEFAULT '', opening TEXT DEFAULT '',
  state_json TEXT NOT NULL, summary TEXT DEFAULT '', turn_count INTEGER DEFAULT 0,
  created_at INTEGER, updated_at INTEGER
);
CREATE TABLE IF NOT EXISTS turns (
  id INTEGER PRIMARY KEY AUTOINCREMENT, save_id TEXT, n INTEGER, action TEXT,
  narrative TEXT, options_json TEXT, check_json TEXT, consequences_json TEXT,
  state_json TEXT, created_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_turns_save ON turns(save_id, n);
CREATE TABLE IF NOT EXISTS bookmarks (
  id TEXT PRIMARY KEY, save_id TEXT, label TEXT, turn_n INTEGER,
  state_json TEXT, summary TEXT, created_at INTEGER
);
CREATE TABLE IF NOT EXISTS custom_worlds (
  id TEXT PRIMARY KEY, name TEXT, intro TEXT DEFAULT '', genre TEXT DEFAULT '其他',
  doc TEXT, brief TEXT DEFAULT '', seed TEXT DEFAULT '', spec_version INTEGER DEFAULT 1, author TEXT DEFAULT '', event_freq TEXT DEFAULT 'mid', time_system TEXT DEFAULT 'auto',
  protagonist_card TEXT DEFAULT '', npc_cards_json TEXT DEFAULT '[]',
  created_at INTEGER, updated_at INTEGER
);
CREATE TABLE IF NOT EXISTS usage (
  day TEXT PRIMARY KEY, neurons REAL DEFAULT 0, calls INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS rate_limits (
  k TEXT PRIMARY KEY, window_start INTEGER DEFAULT 0, count INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS login_attempts (
  ip TEXT PRIMARY KEY, fails INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS world_images (
  world_id TEXT PRIMARY KEY, mime TEXT DEFAULT 'image/webp',
  data TEXT NOT NULL, updated_at INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY CHECK(id=1), name TEXT DEFAULT '', gender TEXT DEFAULT '',
  prologue_done_at INTEGER DEFAULT 0, completed_worlds_json TEXT DEFAULT '[]',
  last_world_id TEXT DEFAULT '', custom_unlocked INTEGER DEFAULT -1,
  story_length TEXT DEFAULT 'short',
  endings_json TEXT DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS idempotency_keys (
  scope TEXT NOT NULL, k TEXT NOT NULL, request_hash TEXT NOT NULL,
  status TEXT NOT NULL, response_json TEXT DEFAULT '',
  created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
  PRIMARY KEY(scope, k)
);

DROP TABLE IF EXISTS oauth_states;
DROP TABLE IF EXISTS oauth_sessions;
DROP TABLE IF EXISTS oauth_handoffs;

CREATE INDEX IF NOT EXISTS idx_idem_expires ON idempotency_keys(expires_at);
CREATE INDEX IF NOT EXISTS idx_bookmarks_save ON bookmarks(save_id);
CREATE INDEX IF NOT EXISTS idx_custom_worlds_seed ON custom_worlds(seed);
CREATE INDEX IF NOT EXISTS idx_rate_window ON rate_limits(window_start);
