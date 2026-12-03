CREATE TABLE IF NOT EXISTS media_reservations(room TEXT PRIMARY KEY, month TEXT NOT NULL, until_ms INTEGER NOT NULL, created_ms INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS media_reservation_month ON media_reservations(month);
CREATE INDEX IF NOT EXISTS media_reservation_active ON media_reservations(until_ms);
CREATE TABLE IF NOT EXISTS media_passes(uid TEXT NOT NULL, room TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY(uid,room));
CREATE INDEX IF NOT EXISTS media_passes_daily ON media_passes(uid,day);