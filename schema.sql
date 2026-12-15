-- DumpSlip D1 schema (database "dumpslip"). Apply once; safe to re-run.
CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS facilities (
  id TEXT PRIMARY KEY,            -- tx-<TCEQ Additional ID>
  state TEXT NOT NULL,
  auth_id TEXT, program TEXT, name TEXT, ptype TEXT, legal TEXT, phys TEXT,
  rn TEXT, county TEXT, region TEXT,
  addr1 TEXT, addr2 TEXT, city TEXT, zip TEXT,
  near_txt TEXT, near_city TEXT, near_zip TEXT,
  lat REAL, lon REAL,
  slug TEXT, kind TEXT,           -- kind: landfill | transfer | collection
  lmop_id TEXT,
  hash TEXT, seen_at TEXT, updated_at TEXT
);
CREATE INDEX IF NOT EXISTS fac_state_kind ON facilities(state, kind);
CREATE TABLE IF NOT EXISTS lmop (
  id TEXT PRIMARY KEY,            -- EPA LMOP landfill ID
  state TEXT, name TEXT, city TEXT, county TEXT, lat REAL, lon REAL,
  data TEXT,                      -- JSON of selected fields
  hash TEXT, updated_at TEXT
);
CREATE INDEX IF NOT EXISTS lmop_state ON lmop(state);
CREATE TABLE IF NOT EXISTS pages (
  path TEXT PRIMARY KEY, html TEXT NOT NULL, hash TEXT, updated_at TEXT
);
CREATE TABLE IF NOT EXISTS runs (
  id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, source TEXT, status TEXT, changed INTEGER, note TEXT
);
