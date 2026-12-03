CREATE TABLE IF NOT EXISTS votes (id TEXT PRIMARY KEY, category TEXT NOT NULL, mode TEXT NOT NULL, winner TEXT NOT NULL, loser TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS ratings (category TEXT NOT NULL, mode TEXT NOT NULL, celebrity TEXT NOT NULL, wins INTEGER DEFAULT 0, losses INTEGER DEFAULT 0, PRIMARY KEY(category,mode,celebrity));
CREATE TRIGGER IF NOT EXISTS vote_rating AFTER INSERT ON votes BEGIN
 INSERT INTO ratings(category,mode,celebrity,wins,losses) VALUES(NEW.category,NEW.mode,NEW.winner,1,0) ON CONFLICT(category,mode,celebrity) DO UPDATE SET wins=wins+1;
 INSERT INTO ratings(category,mode,celebrity,wins,losses) VALUES(NEW.category,NEW.mode,NEW.loser,0,1) ON CONFLICT(category,mode,celebrity) DO UPDATE SET losses=losses+1;
END;
CREATE TABLE IF NOT EXISTS quota (uid TEXT NOT NULL, day TEXT NOT NULL, created INTEGER NOT NULL DEFAULT 0, minutes INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(uid,day));
CREATE TABLE IF NOT EXISTS membership (uid TEXT PRIMARY KEY, room TEXT NOT NULL, until_ms INTEGER NOT NULL);
